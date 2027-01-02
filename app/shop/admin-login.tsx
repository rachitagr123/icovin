"use client";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./auth";

export function AdminLogin() {
  const router = useRouter();
  const { signIn, signOut, session, profile, isAdmin, loading } = useAuth();
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && isAdmin) router.replace("/admin/");
  }, [isAdmin, loading, router]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const message = await signIn(loginId, password);
    setBusy(false);
    if (message) setError(message);
  }

  const signedInCustomer = !loading && session && !isAdmin;

  return (
    <div className="adminLogin">
      <div className="adminLoginCard">
        <h1>Icovin Admin</h1>
        <p>Manage orders, products and accounts.</p>
        {signedInCustomer ? (
          <>
            <p className="storeError">
              {profile?.email} is a customer account and cannot open the admin portal.
            </p>
            <button type="button" className="adminSubmit" onClick={() => signOut("/admin/login/")}>
              Sign out and use the admin ID
            </button>
          </>
        ) : (
          <form onSubmit={submit}>
            <label>
              Admin ID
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
              <span className="passwordField">
                <input
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button type="button" onClick={() => setShow(!show)}>
                  {show ? "Hide" : "Show"}
                </button>
              </span>
            </label>
            {error && <p className="storeError">{error}</p>}
            <button className="adminSubmit" disabled={busy}>
              {busy ? "Signing in…" : "Sign in to admin"}
            </button>
          </form>
        )}
        <a className="adminBack" href="/">
          Back to the store
        </a>
      </div>
    </div>
  );
}
