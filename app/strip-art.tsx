import { useId } from "react";

// A single sheet with a shallow bend and a light-catching edge.
export function StripArt() {
  const id = useId();
  const url = (n: string) => "url(#" + id + n + ")";
  const sheet =
    "M48 129 Q50 125 55 124 C188 69 307 162 440 73 Q445 70 447 76 L502 265 Q503 269 500 271 C370 367 239 242 116 321 Q112 323 111 319 Z";
  return (
    <svg viewBox="0 0 556 400" className="amberSheet" aria-hidden="true">
      <defs>
        <linearGradient id={id + "surface"} x1="0" x2="1" y1=".6" y2=".33">
          <stop stopColor="#b66515" />
          <stop offset=".095" stopColor="#df8531" />
          <stop offset=".21" stopColor="#ffc672" />
          <stop offset=".33" stopColor="#e6882f" />
          <stop offset=".64" stopColor="#d78725" />
          <stop offset=".86" stopColor="#ea8a25" />
          <stop offset=".97" stopColor="#f9b75b" />
          <stop offset="1" stopColor="#aa4e10" />
        </linearGradient>
        <linearGradient id={id + "rim"} x1="0" x2=".84" y1="0" y2="1">
          <stop stopColor="#fffbc1" />
          <stop offset=".36" stopColor="#ffc879" />
          <stop offset=".46" stopColor="#c97113" />
          <stop offset=".66" stopColor="#ffea87" />
          <stop offset="1" stopColor="#f89a35" />
        </linearGradient>
        <linearGradient id={id + "shine"} x1=".48" x2=".55" y1="0" y2="1">
          <stop stopColor="#fff5bc" stopOpacity=".62" />
          <stop offset=".14" stopColor="#ffe29e" stopOpacity=".02" />
          <stop offset=".75" stopColor="#ffc95c" stopOpacity=".04" />
          <stop offset="1" stopColor="#fff4ac" stopOpacity=".5" />
        </linearGradient>
        <pattern
          id={id + "dust"}
          patternUnits="userSpaceOnUse"
          width="182"
          height="151"
        >
          {Array.from({ length: 94 }, (_, i) => (
            <circle
              key={i}
              fill="#ffdf96"
              cx={(i * i * 17.4 + 12) % 182}
              cy={(i * 71.375) % 151}
              r={0.27 + (i % 7) * 0.12}
            />
          ))}
        </pattern>
      </defs>
      <path
        d={sheet}
        fill={url("surface")}
        stroke={url("rim")}
        strokeWidth="1.1"
        fillOpacity=".78"
      />
      <path d={sheet} fill={url("shine")} />
      <path d={sheet} fill={url("dust")} opacity=".29" />
    </svg>
  );
}
