"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUpCustomer, useAuth } from "./auth";
import { safePath } from "./money";

export function SignupForm() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [next, setNext] = useState("");
  const set = (key: keyof typeof form) => (event: { target: { value: string } }) =>
    setForm({ ...form, [key]: event.target.value });

  useEffect(() => {
    setNext(safePath(new URLSearchParams(location.search).get("next")));
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const message =
      (await signUpCustomer(form.email, form.password, form.fullName, form.phone)) ||
      (await signIn(form.email, form.password));
    if (message) {
      setBusy(false);
      setError(message);
    } else router.replace(next || "/account/");
  }

  return (
    <section className="storePage authPage">
      <div className="card formCard">
        <h1>Create account</h1>
        <p>Your orders stay with this login.</p>
        <form onSubmit={submit}>
          <label>
            Full name
            <input value={form.fullName} onChange={set("fullName")} required autoComplete="name" />
          </label>
          <label>
            Email
            <input type="email" value={form.email} onChange={set("email")} required autoComplete="email" />
          </label>
          <label>
            Mobile
            <input value={form.phone} onChange={set("phone")} required inputMode="numeric" autoComplete="tel" />
          </label>
          <label>
            Password
            <input type="password" value={form.password} onChange={set("password")} required minLength={6} autoComplete="new-password" />
          </label>
          {error && <p className="storeError">{error}</p>}
          <button className="storeBtn" disabled={busy}>
            {busy ? "Creating account…" : "Create account"}
          </button>
        </form>
        <p>
          Already have an account?{" "}
          <Link href={next ? "/login/?next=" + encodeURIComponent(next) : "/login/"}>
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
