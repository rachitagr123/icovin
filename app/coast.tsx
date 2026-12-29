"use client";
import { useEffect, useRef, useState } from "react";

// Keep the full illustration out of the opening download on fast connections,
// where native lazy loading can fetch artwork several screens ahead.
export function Coast() {
  const marker = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setReady(true);
      },
      { rootMargin: "110% 0px" },
    );
    observer.observe(marker.current!);
    return () => observer.disconnect();
  }, []);
  const image = (
    <img
      width={1774}
      height={887}
      loading="lazy"
      decoding="async"
      alt=""
      src="/images/company/coast-1800.webp"
      srcSet="/images/company/coast-850.webp 850w, /images/company/coast-1800.webp 1774w"
      sizes="(max-width: 700px) 98vw, 75vw"
    />
  );
  return (
    <span ref={marker} className="coastArt">
      {ready ? image : <noscript>{image}</noscript>}
    </span>
  );
}
