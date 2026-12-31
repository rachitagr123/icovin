"use client";
import "./trust.css";
export default function Missing() {
  return (
    <div className="intro">
      <div className="hero wrap">
        <div className="copy">
          <h1>404</h1>
          <p>This page dissolved. The rest of the strips are right here.</p>
          <div className="recoverLinks">
            <a href="/products/" className="btn">
              View all strips
            </a>
            <button
              type="button"
              onClick={() =>
                document
                  .querySelector<HTMLButtonElement>(".findTrigger")
                  ?.click()
              }
            >
              Search Icovin
            </button>
            <a href="/">Home</a>
          </div>
        </div>
        <figure className="solo">
          <img
            loading="lazy"
            src="/images/step2.webp"
            alt="Dissolving strip concept render"
          />
        </figure>
      </div>
    </div>
  );
}
