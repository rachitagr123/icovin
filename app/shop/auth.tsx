"use client";
import type { Session } from "@supabase/supabase-js";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "./client";
import { errorMessage, loginToEmail } from "./money";
import type { Profile } from "./types";

type AuthState = {
  loading: boolean;
  session: Session | null;
  profile: Profile | null;
  isAdmin: boolean;
  signIn: (loginId: string, password: string) => Promise<string | null>;
  signOut: (to: string) => Promise<void>;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

async function fetchProfile(userId: string) {
  const { data } = await supabase
    .from("profiles")
    .select("id, username, email, full_name, phone, role, disabled")
    .eq("id", userId)
    .maybeSingle();
  return (data as Profile | null) ?? null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  // Set while signing out, so page guards don't redirect before we leave.
  const leaving = useRef(false);

  const apply = useCallback(async (next: Session | null) => {
    const nextProfile = next ? await fetchProfile(next.user.id) : null;
    setSession(next);
    setProfile(nextProfile);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) void apply(data.session);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, next) => {
      if (leaving.current) return;
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
        setTimeout(() => {
          if (active) void apply(next);
        }, 0);
      } else {
        setSession(next);
      }
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [apply]);

  const signIn = useCallback(async (loginId: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email: loginToEmail(loginId),
      password,
    });
    if (!error) return null;
    return error.message === "Invalid login credentials"
      ? "Wrong email or password."
      : error.message;
  }, []);

  const signOut = useCallback(async (to: string) => {
    leaving.current = true;
    await supabase.auth.signOut();
    location.replace(to);
  }, []);

  const refresh = useCallback(async () => {
    const { data } = await supabase.auth.getSession();
    await apply(data.session);
  }, [apply]);

  const isAdmin = Boolean(profile?.role === "admin" && !profile.disabled);

  return (
    <AuthContext.Provider
      value={{ loading, session, profile, isAdmin, signIn, signOut, refresh }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export async function signUpCustomer(
  email: string,
  password: string,
  fullName: string,
  phone: string,
) {
  const { error } = await supabase.rpc("sign_up_customer", {
    p_email: email,
    p_password: password,
    p_full_name: fullName,
    p_phone: phone,
  });
  return error ? errorMessage(error) : null;
}
