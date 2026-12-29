import type { Product } from "./data";

// The stem of the I folds back on itself like the cut end of a strip.
// Keeping the lettering as paths also avoids changes during font loading.
export function Lettering() {
  return (
    <svg
      className="lettering"
      viewBox="0 0 217 66"
      aria-hidden="true"
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
    >
      <path
        transform="scale(.88 1)"
        d="M0 6H39C28 10 25 23 25 33S28 56 39 60H0C10 56 14 43 14 33S10 10 0 6ZM7 9Q20 12 23 22Q21 12 31 9ZM8 57Q19 55 23 44Q21 54 31 57Z"
      />
      <path d="M69 50C65 58 60 61 52 61C39 61 32 52 32 41C32 28 41 20 54 20C64 20 69 25 69 31A5 5 0 0 1 59 31C59 26 58 23 53 23C45 23 42 31 42 39Q42 57 55 57Q62 57 67 49Z" />
      <path d="M92 20A21 20.5 0 1 1 92 61A21 20.5 0 1 1 92 20ZM90 23C75 23 80 58 94 58C109 58 104 23 90 23Z" />
      <path d="M108 21H129V23Q122 23 124 28L134 50L142 29Q144 24 137 23V21H153V23Q148 23 145 30L132 61H129L114 28Q112 23 108 23Z" />
      <path d="M150 24L163 20V53Q163 58 169 58V60H148V58Q154 58 154 53V31Q154 26 150 26Z" />
      <path d="M159 0Q159 10 168 12Q159 13 158 20Q157 13 148 12Q157 10 159 0Z" />
      <path d="M168 24L181 20V27C188 18 207 15 207 32V53Q207 58 213 58V60H193V58Q198 58 198 53V34C198 22 188 23 182 31V53Q182 58 187 58V60H168V58Q173 58 173 53V31Q173 26 168 26Z" />
      <path d="M194 4H202V5.6H199V13H197V5.6H194ZM203 4H205L208.5 10L212 4H214V13H212V7L209 12H208L205 7V13H203Z" />
    </svg>
  );
}
export function Wordmark() {
  return (
    <a className="wordmark" href="/" aria-label="Icovin home">
      <Lettering />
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
