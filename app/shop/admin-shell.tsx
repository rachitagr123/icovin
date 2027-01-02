"use client";
import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Package,
  ReceiptText,
  Settings,
  Users,
} from "lucide-react";
import { useAuth } from "./auth";

const LINKS = [
  { label: "Overview", href: "/admin/", Icon: LayoutDashboard },
  { label: "Orders", href: "/admin/orders/", Icon: ReceiptText },
  { label: "Products", href: "/admin/products/", Icon: Package },
  { label: "Accounts", href: "/admin/accounts/", Icon: Users },
  { label: "Settings", href: "/admin/settings/", Icon: Settings },
];

const trim = (path: string) => path.replace(/\/+$/, "");

/**
 * Wraps every admin page from the route layout, so it stays mounted while
 * moving between pages and access is checked only when the portal opens.
 */
export function AdminShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const { loading, profile, isAdmin, signOut } = useAuth();

  useEffect(() => {
    if (!loading && !isAdmin) router.replace("/admin/login/");
  }, [isAdmin, loading, router]);

  if (loading || !isAdmin) {
    return (
      <div className="adminLogin">
        <div className="adminLoginCard">
          <h1>Icovin Admin</h1>
          <p>Opening the admin portal…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="adminApp">
      <aside>
        <Link href="/admin/" className="adminBrand">
          Icovin <em>Admin</em>
        </Link>
        <nav aria-label="Admin">
          {LINKS.map(({ label, href, Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={trim(path) === trim(href) ? "page" : undefined}
            >
              <Icon size={18} /> {label}
            </Link>
          ))}
        </nav>
        <div className="adminUser">
          <span>Signed in as {profile?.username}</span>
          <a href="/">
            <ExternalLink size={18} /> View store
          </a>
          <button type="button" onClick={() => signOut("/admin/login/")}>
            <LogOut size={18} /> Sign out
          </button>
        </div>
      </aside>
      <div className="adminMain">{children}</div>
    </div>
  );
}

export function AdminHeading({ title, note }: { title: string; note: string }) {
  return (
    <div className="adminHeading">
      <h1>{title}</h1>
      <p>{note}</p>
    </div>
  );
}
