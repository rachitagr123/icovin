"use client";
import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./auth";

export function RequireLogin({
  children,
  customerOnly = false,
  next = "/account/",
}: {
  children: ReactNode;
  customerOnly?: boolean;
  next?: string;
}) {
  const router = useRouter();
  const { loading, session, profile, isAdmin } = useAuth();
  const adminElsewhere = customerOnly && isAdmin;
  useEffect(() => {
    if (loading) return;
    if (!session) router.replace("/login/?next=" + encodeURIComponent(next));
    else if (profile?.disabled) router.replace("/login/?disabled=1");
    else if (adminElsewhere) router.replace("/admin/");
  }, [adminElsewhere, loading, next, profile, router, session]);

  if (loading || !session || !profile || profile.disabled || adminElsewhere) {
    return (
      <section className="storePage">
        <div className="pageHead">
          <h1>Account</h1>
        </div>
        <p>Loading…</p>
      </section>
    );
  }
  return children;
}
