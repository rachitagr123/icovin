"use client";
import Link from "next/link";
import { LayoutDashboard, ShoppingBag, UserRound } from "lucide-react";
import { useAuth } from "./auth";
import { useCart } from "./cart";

export function StoreActions() {
  const { session, profile, isAdmin } = useAuth();
  const { count, setOpen } = useCart();
  return (
    <div className="storeActions">
      {isAdmin ? (
        <Link className="adminPill" href="/admin/">
          <LayoutDashboard size={17} />
          <span>
            Admin<span className="wideOnly"> panel</span>
          </span>
        </Link>
      ) : (
        <Link
          className="storeIcon"
          href={session ? "/account/" : "/login/"}
          aria-label={session ? "Your account" : "Sign in"}
        >
          <UserRound size={20} />
          <span>
            {session ? profile?.full_name?.split(" ")[0] || "Account" : "Sign in"}
          </span>
        </Link>
      )}
      <button
        type="button"
        className="storeIcon"
        aria-label={"Cart, " + count + " items"}
        onClick={() => setOpen(true)}
      >
        <ShoppingBag size={20} />
        <span>Cart</span>
        {count > 0 && <b>{count}</b>}
      </button>
    </div>
  );
}
