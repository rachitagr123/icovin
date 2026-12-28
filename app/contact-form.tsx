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
          <h1>Get in touch</h1>
          <p>
            Questions about a strip, feedback or a partnership idea? Draft your
            enquiry here.
          </p>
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
                  <small>Concept render</small>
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
              [subject, data.get("message"), data.get("name")].join("\n\n"),
            );
          }}
        >
          <p id="notice">
            This form isn’t connected yet. Nothing is sent. Please leave out
            medical or sensitive details.
          </p>
          <fieldset disabled={!ready}>
            <label>
              Your name
              <input
                name="name"
                required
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
                rows={3}
                maxLength={1500}
                required
                onChange={(e) => {
                  const field = e.currentTarget;
                  field.setCustomValidity(
                    field.value && !field.value.trim()
                      ? "Please enter a message."
                      : "",
                  );
                }}
                placeholder="What would you like to know?"
              />
            </label>
            <button type="submit" className="btn" aria-describedby="notice">
              Preview enquiry <ArrowDown size={18} />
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
              <span role="status">{status}</span>
            </div>
          )}
          <p className="folioNote">Email and phone details pending.</p>
        </form>
      </div>
    </section>
  );
}
