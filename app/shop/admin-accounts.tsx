"use client";
import { useEffect, useState } from "react";
import { supabase } from "./client";
import { AdminHeading } from "./admin-shell";
import { errorMessage } from "./money";

type Account = {
  id: string;
  username: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  role: string;
  disabled: boolean;
  created_at: string;
  order_count: number;
};

export function AdminAccounts() {
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  const [error, setError] = useState("");
  const load = () =>
    supabase.rpc("admin_list_users").then(({ data, error: loadError }) => {
      if (loadError) setError(errorMessage(loadError));
      setAccounts((data as Account[]) ?? []);
    });
  useEffect(() => {
    void load();
  }, []);

  async function toggle(account: Account) {
    setError("");
    const { error: saveError } = await supabase.rpc("admin_set_disabled", {
      p_user_id: account.id,
      p_disabled: !account.disabled,
    });
    if (saveError) setError(errorMessage(saveError));
    else void load();
  }

  return (
    <>
      <AdminHeading title="Accounts" note="Everyone who has signed up. A disabled account cannot order." />
      {error && <p className="storeError">{error}</p>}
      <div className="adminCard">
        {accounts === null ? (
          <p>Loading…</p>
        ) : (
          <div className="tableWrap">
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Mobile</th><th>Type</th><th>Orders</th><th></th></tr>
              </thead>
              <tbody>
                {accounts.map((account) => (
                  <tr key={account.id}>
                    <td>{account.full_name || account.username}</td>
                    <td>{account.email}</td>
                    <td>{account.phone}</td>
                    <td>
                      {account.role === "admin" ? "Admin" : "Customer"}
                      {account.disabled ? " · disabled" : ""}
                    </td>
                    <td>{account.order_count}</td>
                    <td>
                      {account.role !== "admin" && (
                        <button type="button" onClick={() => toggle(account)}>
                          {account.disabled ? "Enable" : "Disable"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
