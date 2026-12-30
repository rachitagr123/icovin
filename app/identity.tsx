import type { Product } from "./data";

export function Wordmark() {
  return (
    <a className="wordmark" href="/" aria-label="Icovin home">
      <img
        src="/images/studio/icovin.webp"
        width={480}
        height={212}
        alt="Icovin Premium Healthcare"
      />
    </a>
  );
}

export function Seal({ slug }: { slug: string }) {
  return (
    <svg
      className="seal"
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {slug === "snooz" ? (
        <>
          <path d="M31.4 26A15 15 0 0 1 14.8 5a15.2 15.2 0 1 0 16.6 21Z" />
          <path
            d="M26 5Q26 13 33 13Q26 13 26 21Q26 13 19 13Q26 13 26 5Z"
            fill="currentColor"
          />
        </>
      ) : slug === "visionz" ? (
        <>
          <path d="M2 20Q20 -2 38 20Q20 42 2 20Z" />
          <circle cx="20" cy="20" r="8" />
          <circle cx="20" cy="20" r="3" fill="currentColor" />
        </>
      ) : slug === "sparkz" ? (
        <>
          <circle cx="20" cy="20" r="8" />
          {Array.from({ length: 16 }, (_, i) => (
            <path
              key={i}
              d={i % 2 ? "M20 6V9" : "M20 2V9"}
              transform={"rotate(" + i * 22.5 + " 20 20)"}
            />
          ))}
        </>
      ) : slug === "wingz" ? (
        <>
          {Array.from({ length: 6 }, (_, i) => (
            <ellipse
              key={i}
              cx="20"
              cy="12"
              rx="5.4"
              ry="9"
              transform={"rotate(" + i * 60 + " 20 20)"}
            />
          ))}
        </>
      ) : (
        <>
          <circle cx="20" cy="20" r="13" />
          <path d="M8 17C-10 35 47 16 31 12M7 19C-7 35 42 20 32 14" />
        </>
      )}
    </svg>
  );
}
export function World({ p, front = false }: { p: Product; front?: boolean }) {
  const slug = p.slug;
  return (
    <div
      aria-hidden="true"
      className={"world " + slug + (front ? " foreground" : " surround")}
    >
      {slug === "snooz" ? (
        <div className="ribbon" />
      ) : (
        <div className="orbitWorld">
          <div className="orb" />
          {Array.from(
            {
              length:
                slug === "twelvz"
                  ? 4
                  : slug === "wingz"
                    ? 10
                    : slug === "visionz"
                      ? 16
                      : 24,
            },
            (_, i) => (
              <i key={i} style={{ "--i": i } as React.CSSProperties} />
            ),
          )}
        </div>
      )}
    </div>
  );
}
