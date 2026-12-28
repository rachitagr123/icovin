export type Product = {
  slug: string;
  name: string;
  accent: string;
  title: [string, string];
  stream: string;

  base: string;
  goal: string;
  motif: string;
  artNote?: string;
  ingredients: [string, string][];
  flavour?: string;
  description: string;
  angle: number;
};
export const products: Product[] = [
  {
    slug: "snooz",
    title: ["A sliver of", "moonlight."],
    stream: "#f26552",
    name: "Snooz",
    accent: "#efc291",

    base: "#21040b",
    goal: "Sleep & Relaxation",
    motif: "Moonlight",
    artNote:
      "A single curve, repeated in fine gold lines, gives Snooz its crescent. On the cherry-red foil, the lines soften into clouds.",
    angle: -8,
    ingredients: [
      ["Melatonin", "5 mg"],
      ["L-theanine", "50 mg"],
      ["Chamomile extract", "5 mg"],
    ],
    description:
      "An oral film with melatonin, L-theanine and chamomile extract.",
  },
  {
    slug: "visionz",
    title: ["A glint of", "daylight."],
    stream: "#52dcc8",
    name: "Visionz",
    accent: "#A1E9D5",

    base: "#002523",
    goal: "Screen Comfort",
    motif: "Iris",
    artNote:
      "On Visionz the same fine lines radiate from an iris. A pinprick of gold catches the light against deep teal.",
    angle: 6,
    ingredients: [
      ["Lutein", "10 mg"],
      ["Zeaxanthin", "2 mg"],
      ["Astaxanthin", "4 mg"],
    ],
    flavour: "Natural orange (mockup only)",
    description: "An oral film with lutein, zeaxanthin and astaxanthin.",
  },
  {
    slug: "zing",
    title: ["A spark of", "sunlight."],
    stream: "#ffac45",
    name: "Zing",
    accent: "#FAD5A7",

    base: "#431803",
    goal: "Concept only",
    motif: "Sunburst",
    angle: -5,
    ingredients: [],
    description:
      "A burnt orange sunrise breaks across the foil. Zing is a fictional name for a packaging study.",
  },
  {
    slug: "bloom",
    title: ["A blush of", "colour."],
    stream: "#f393b6",
    name: "Bloom",
    accent: "#FFCCD1",

    base: "#380D1E",
    goal: "Concept only",
    motif: "Petal",
    angle: 8,
    ingredients: [],
    description:
      "A rose-coloured flower unfolds across the sachet. Bloom is a fictional design study. The artwork implies no botanical ingredients.",
  },
  {
    slug: "halo",
    title: ["A ring of", "starlight."],
    stream: "#779ffd",
    name: "Halo",
    accent: "#BFD9FF",

    base: "#07152D",
    goal: "Concept only",
    motif: "Orbit",
    angle: -6,
    ingredients: [],
    description:
      "A single ring wraps around a gold planet against midnight blue. Halo is a fictional packaging concept.",
  },
];
export const steps = [
  ["Pull", "With dry fingers, take a strip from the pouch."],
  ["Place", "Lay the film on your tongue."],
  ["Dissolve", "Let the film dissolve."],
];
export const pending = "Awaiting approved label";
export const formatNote =
  "Format illustration only. Check the final pack for directions before use.";
export function label(p: Product) {
  return [
    ["FSSAI category", pending],
    ["FSSAI licence number", pending],
    ["Pack", p.ingredients.length ? "30 strips in the mockup" : pending],
    ["Flavour", p.flavour || pending],
    [
      "Ingredients shown",
      p.ingredients.map((i) => i.join(" · ")).join(", ") || pending,
    ],
    ["Full formula, serving size & %RDA", pending],
    ["Plant parts & botanical cautions", pending],
    ["Intended audience", pending],
    ["Use, timing & duration", pending],
    ["Warnings, interactions & storage", pending],
  ];
}

// Only these concepts have ingredient information in the supplied mockups.
export const documented = products.filter((p) => p.ingredients.length > 0);

export const ingredientKey = (name: string) =>
  name.toLowerCase().replaceAll(" ", "-");
