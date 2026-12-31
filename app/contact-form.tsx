"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, ArrowDown, Check, Copy } from "lucide-react";
import { products } from "./data";
import { palette } from "./objects";

const general = "General enquiry";
const subjects = [general, "Partnerships", ...products.map((p) => p.name)];

export function ContactForm() {
  const [ready, setReady] = useState(false);
  const [subject, setSubject] = useState(general);
  const message = useRef<HTMLTextAreaElement>(null);
  const [length, setLength] = useState(0);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const preview = useRef<HTMLDivElement>(null);
  const item = products.find((p) => p.name === subject);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    setSubject(products.find((p) => p.slug === slug)?.name ?? general);
    setReady(true);
  }, []);
  useEffect(() => {
    if (draft) preview.current?.focus();
  }, [draft]);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Copied");
    } catch {
      setStatus("Select the message and copy it manually.");
    }
  }

  return (
    <section
      className="reading folio correspondence"
      style={item ? palette(item) : undefined}
    >
      <div className="wrap">
        <div className="letterHead">
          <h1>Prepare a draft</h1>
          <p>Check the answers first, or write a message to copy for later.</p>
          <a className="folioLink" href="/faq/">
            Find an answer <ArrowRight aria-hidden="true" />
          </a>
          <div className="letterArt">
            {item ? (
              <a key={item.slug} href={"/products/" + item.slug + "/"}>
                <img
                  src={"/images/" + item.slug + ".webp"}
                  alt=""
                  width={640}
                  height={800}
                />
                <span>
                  {item.name} <ArrowUpRight size={22} />
                  <small>Box front</small>
                </span>
              </a>
            ) : (
              <a href="/products/" className="folioLink">
                Explore the collection <ArrowRight />
              </a>
            )}
          </div>
        </div>
        <form
          id="enquiry"
          onInput={() => {
            setDraft("");
            setStatus("");
          }}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            setDraft(
              [
                subject,
                String(data.get("message")).trim(),
                String(data.get("name")).trim(),
              ]
                .filter(Boolean)
                .join("\n\n"),
            );
          }}
        >
          <p id="notice">
            This form isn’t connected yet. Nothing is sent. Please leave out
            medical or sensitive details.
          </p>
          <fieldset disabled={!ready}>
            <label>
              Your name (optional)
              <input
                name="name"
                maxLength={80}
                pattern=".*\S.*"
                autoComplete="off"
                placeholder="First name"
              />
            </label>
            <label>
              What’s this about?
              <select
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                {subjects.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              Message
              <textarea
                name="message"
                ref={message}
                aria-describedby="notice messageCount"
                rows={3}
                maxLength={1500}
                required
                onChange={(e) => {
                  const field = e.currentTarget;
                  setLength(field.value.length);
                  field.setCustomValidity(
                    field.value && !field.value.trim()
                      ? "Please enter a message."
                      : "",
                  );
                }}
                placeholder="What would you like to know?"
              />
            </label>
            <small id="messageCount">{length} / 1,500 characters</small>
            <button type="submit" className="btn" aria-describedby="notice">
              Preview draft <ArrowDown size={18} />
            </button>
          </fieldset>
          {draft && (
            <div
              className="draft"
              ref={preview}
              tabIndex={-1}
              role="region"
              aria-label="Unsent draft"
            >
              <strong>Draft · Unsent</strong>
              <p>{draft}</p>
              <button type="button" className="folioLink" onClick={copyMessage}>
                {status === "Copied" ? <Check /> : <Copy />} Copy draft
              </button>
              <button
                type="button"
                className="folioLink editDraft"
                onClick={() => message.current?.focus()}
              >
                Edit message
              </button>
              <span role="status">{status}</span>
            </div>
          )}
          <noscript>
            <p className="folioNote">Enable JavaScript to prepare a draft.</p>
          </noscript>
        </form>
      </div>
    </section>
  );
}
