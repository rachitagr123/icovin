"use client";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "./client";
import { AdminHeading } from "./admin-shell";
import { useCatalog } from "./catalog";
import { errorMessage } from "./money";
import type { CatalogProduct } from "./types";

const empty = {
  slug: "",
  name: "",
  description: "",
  goal: "",
  image: "",
  price: "",
  stock: "",
};

export function AdminProducts() {
  // Keeps the store's prices current when the admin clicks back to it.
  const { reload } = useCatalog();
  const [products, setProducts] = useState<CatalogProduct[] | null>(null);
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const load = () =>
    supabase
      .from("products")
      .select("*")
      .order("sort")
      .then(({ data, error: loadError }) => {
        if (loadError) setError(loadError.message);
        setProducts((data as CatalogProduct[]) ?? []);
      });
  useEffect(() => {
    void load();
  }, []);

  const edit = (id: number | undefined, change: Partial<CatalogProduct>) =>
    setProducts((list) =>
      (list ?? []).map((item) => (item.id === id ? { ...item, ...change } : item)),
    );

  async function done(saveError: unknown, text: string) {
    if (saveError) {
      setMessage("");
      setError(errorMessage(saveError));
      return;
    }
    setError("");
    setMessage(text);
    await Promise.all([load(), reload()]);
  }

  async function save(product: CatalogProduct) {
    const { error: saveError } = await supabase
      .from("products")
      .update({
        name: product.name,
        price_paise: product.price_paise,
        stock: product.stock,
        active: product.active,
      })
      .eq("id", product.id);
    await done(saveError, product.name + " saved.");
  }

  async function add(event: FormEvent) {
    event.preventDefault();
    const slug = form.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    const { error: saveError } = await supabase.from("products").insert({
      slug,
      name: form.name.trim(),
      description: form.description.trim(),
      goal: form.goal.trim(),
      image: form.image.trim() || "/images/thumbnails/twelvz.webp",
      price_paise: Math.round(Number(form.price) * 100),
      stock: Number(form.stock) || 0,
      active: true,
      sort: (products?.length ?? 0) + 1,
    });
    if (!saveError) setForm(empty);
    await done(saveError, form.name.trim() + " added.");
  }

  async function remove(product: CatalogProduct) {
    if (!confirm("Remove " + product.name + " from the store?")) return;
    const { count } = await supabase
      .from("order_items")
      .select("id", { count: "exact", head: true })
      .eq("product_id", product.id);
    // Products on past orders are hidden, so those orders stay complete.
    const { error: removeError } = count
      ? await supabase.from("products").update({ active: false }).eq("id", product.id)
      : await supabase.from("products").delete().eq("id", product.id);
    await done(removeError, product.name + (count ? " hidden from the store." : " deleted."));
  }

  const field = (key: keyof typeof form, label: string, type = "text", required = false) => (
    <label>
      {label}
      <input
        type={type}
        min={type === "number" ? 0 : undefined}
        value={form[key]}
        required={required}
        onChange={(event) => setForm({ ...form, [key]: event.target.value })}
      />
    </label>
  );

  return (
    <>
      <AdminHeading title="Products" note="Change a price or stock, then press Save on that row." />
      {error && <p className="storeError">{error}</p>}
      {message && <p className="adminOk" role="status">{message}</p>}
      <div className="adminCard">
        {products === null ? (
          <p>Loading…</p>
        ) : (
          <div className="tableWrap">
            <table>
              <thead>
                <tr><th>Product</th><th>Price ₹</th><th>Stock (boxes)</th><th>On sale</th><th></th></tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <input
                        value={product.name}
                        aria-label={product.slug + " name"}
                        onChange={(event) => edit(product.id, { name: event.target.value })}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min={0}
                        value={product.price_paise / 100}
                        aria-label={product.slug + " price"}
                        onChange={(event) =>
                          edit(product.id, { price_paise: Math.round(Number(event.target.value) * 100) })
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min={0}
                        value={product.stock}
                        aria-label={product.slug + " stock"}
                        onChange={(event) => edit(product.id, { stock: Number(event.target.value) })}
                      />
                    </td>
                    <td>
                      <input
                        type="checkbox"
                        checked={product.active}
                        aria-label={product.slug + " on sale"}
                        onChange={(event) => edit(product.id, { active: event.target.checked })}
                      />
                    </td>
                    <td className="rowActions">
                      <button type="button" className="primary" onClick={() => save(product)}>Save</button>
                      <button type="button" onClick={() => remove(product)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <form className="adminCard adminForm" onSubmit={add}>
        <h2>Add a product</h2>
        <div className="adminFields">
          {field("name", "Name", "text", true)}
          {field("slug", "Web address name (e.g. glowz)", "text", true)}
          {field("price", "Price ₹", "number", true)}
          {field("stock", "Stock (boxes)", "number", true)}
          {field("goal", "Goal (e.g. Sleep)")}
          {field("image", "Image path")}
        </div>
        {field("description", "Description")}
        <button type="submit" className="primary">Add product</button>
      </form>
    </>
  );
}
