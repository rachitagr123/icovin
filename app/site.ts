export const site = (process.env.SITE_URL || "https://icovin.in").replace(
  /\/$/,
  "",
);

export function privateMeta(path: string, title: string) {
  return {
    title,
    robots: { index: false, follow: false },
    alternates: { canonical: site + path },
  };
}

export function pageMeta(
  path: string,
  title: string,
  description: string,
  image = "/images/studio/range.jpg",
) {
  const headline = path === "/" ? title : title + " · Icovin";
  const images = [image];
  return {
    title: { absolute: headline },
    alternates: { canonical: site + path },
    description,
    openGraph: {
      type: "website" as const,
      title: headline,
      description,
      images,
      siteName: "Icovin",
      url: site + path,
    },
    twitter: {
      card: "summary_large_image" as const,
      title: headline,
      description,
      images,
    },
  };
}
