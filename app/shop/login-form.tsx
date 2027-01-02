"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "./auth";
import { safePath } from "./money";

export function LoginForm() {
  const router = useRouter();
  const { signIn, session, profile, isAdmin, loading } = useAuth();
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [next, setNext] = useState("");

  useEffect(() => {
    const nextPath = safePath(new URLSearchParams(location.search).get("next"));
    setNext(nextPath);
    if (loading || !session || !profile || profile.disabled) return;
    router.replace(isAdmin ? "/admin/" : nextPath || "/account/");
  }, [isAdmin, loading, profile, router, session]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const message = await signIn(loginId, password);
    setBusy(false);
    if (message) setError(message);
  }

  return (
    <section className="storePage authPage">
      <div className="card formCard">
        <h1>Sign in</h1>
        <p>Sign in to check out and track your orders.</p>
        {profile?.disabled && (
          <p className="storeError">This account is disabled. Contact Icovin.</p>
        )}
        <form onSubmit={submit}>
          <label>
            Email
            <input
              value={loginId}
              onChange={(event) => setLoginId(event.target.value)}
              autoComplete="username"
              autoCapitalize="none"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error && <p className="storeError">{error}</p>}
          <button className="storeBtn" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p>
          New here?{" "}
          <Link href={next ? "/signup/?next=" + encodeURIComponent(next) : "/signup/"}>
            Create an account
          </Link>
        </p>
        <p className="note">
          Running the store? <Link href="/admin/login/">Admin sign in</Link>
        </p>
      </div>
    </section>
  );
}
