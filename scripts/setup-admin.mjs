import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";

for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#")) continue;
  const cut = trimmed.indexOf("=");
  process.env[trimmed.slice(0, cut)] = trimmed.slice(cut + 1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secret = process.env.SUPABASE_SECRET_KEY;
const login = process.env.ADMIN_LOGIN || "admin";
const password = process.env.ADMIN_PASSWORD;
if (!url || !secret || !password) {
  throw new Error("Missing Supabase or admin credentials in .env.local");
}

const admin = createClient(url, secret, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const email = login.includes("@") ? login : login + "@icovin.in";
const { data: listed } = await admin.auth.admin.listUsers();
const existing = listed?.users?.find((user) => user.email === email);
if (existing) {
  const { error } = await admin.auth.admin.updateUserById(existing.id, {
    password,
    email_confirm: true,
  });
  if (error) throw error;
  await admin.from("profiles").update({ role: "admin", username: login }).eq("id", existing.id);
  console.log("Updated admin", email);
} else {
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { username: login, full_name: "Icovin admin" },
  });
  if (error) throw error;
  await admin.from("profiles").update({ role: "admin", username: login }).eq("id", data.user.id);
  console.log("Created admin", email);
}
