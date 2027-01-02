"use client";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "./client";
import { AdminHeading } from "./admin-shell";
import { useCatalog } from "./catalog";
import { errorMessage } from "./money";

export function AdminSettings() {
  const { reload } = useCatalog();
  const [fee, setFee] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    supabase
      .from("settings")
      .select("delivery_fee_paise")
      .eq("id", 1)
      .maybeSingle()
      .then(({ data }) => setFee(String((data?.delivery_fee_paise ?? 0) / 100)));
  }, []);
  async function save(event: FormEvent) {
    event.preventDefault();
    const { error: saveError } = await supabase
      .from("settings")
      .update({ delivery_fee_paise: Math.round(Number(fee) * 100) })
      .eq("id", 1);
    setError(saveError ? errorMessage(saveError) : "");
    setMessage(saveError ? "" : "Delivery fee saved.");
    if (!saveError) await reload();
  }
  return (
    <>
      <AdminHeading title="Settings" note="Applies to every new order." />
      <form className="adminCard adminForm narrow" onSubmit={save}>
        <label>
          Delivery fee in rupees (0 means free)
          <input
            type="number"
            min={0}
            value={fee ?? ""}
            disabled={fee === null}
            required
            onChange={(event) => setFee(event.target.value)}
          />
        </label>
        <button type="submit" className="primary" disabled={fee === null}>Save fee</button>
        {error && <p className="storeError">{error}</p>}
        {message && <p className="adminOk" role="status">{message}</p>}
      </form>
    </>
  );
}
