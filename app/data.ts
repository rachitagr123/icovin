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
  strips?: 10 | 30;
  flavour?: string;
  description: string;
  angle: number;
};
export const products: Product[] = [
  {
    slug: "snooz",
    strips: 30,
    title: ["A sliver of", "moonlight."],
    stream: "#bc84fa",
    name: "Snooz",
    accent: "#f5d8ff",

    base: "#240f3e",
    goal: "Sleep & Relaxation",
    motif: "Moonlight",
    artNote:
      "A crescent frames the Snooz name. Violet streaks cross the night sky beneath it.",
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
    strips: 30,
    title: ["A glint of", "daylight."],
    stream: "#52dcc8",
    name: "Visionz",
    accent: "#A1E9D5",

    base: "#002523",
    goal: "Screen Comfort",
    motif: "Iris",
    artNote:
      "Fine lines radiate from the iris on Visionz. An orange streak crosses the bottom of the green foil.",
    angle: 6,
    ingredients: [
      ["Lutein", "10 mg"],
      ["Zeaxanthin", "2 mg"],
      ["Astaxanthin", "4 mg"],
    ],
    flavour: "Orange",
    description: "An oral film with lutein, zeaxanthin and astaxanthin.",
  },
  {
    slug: "sparkz",
    name: "Sparkz",
    title: ["A spark of", "sunlight."],
    stream: "#ffac45",
    accent: "#FAD5A7",
    base: "#24160f",
    goal: "Energy & Focus",
    motif: "Sunburst",
    angle: -5,
    ingredients: [
      ["Caffeine", ""],
      ["L-theanine", ""],
      ["Vitamin B6", ""],
      ["Vitamin B12", ""],
    ],
    flavour: "Coffee",
    description:
      "A coffee-flavoured strip with caffeine, L-theanine and vitamins B6 and B12.",
  },
  {
    slug: "wingz",
    name: "Wingz",
    strips: 30,
    title: ["A pair of", "wings."],
    stream: "#fc7088",
    accent: "#ffc7c9",
    base: "#410814",
    goal: "Iron & Vitamins",
    motif: "Wings",
    angle: 8,
    ingredients: [
      ["Iron", ""],
      ["L-methylfolate", ""],
      ["Vitamin B12", ""],
      ["Vitamin C", ""],
    ],
    description:
      "AB-Fortis microencapsulated iron, L-methylfolate and vitamins B12 and C in one strip.",
  },
  {
    slug: "twelvz",
    name: "Twelvz",
    strips: 10,
    title: ["A sliver of", "amber."],
    stream: "#ffae49",
    accent: "#ffd29d",
    base: "#042819",
    goal: "Vitamin B12",
    motif: "Orbit",
    angle: -6,
    ingredients: [["Methylcobalamin", "1,500 mcg"]],
    description:
      "Each strip contains 1,500 mcg of vitamin B12 in the form of methylcobalamin.",
  },
];
export const steps = [
  ["Pull", "With dry fingers, take the strip out of its sachet."],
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
    [
      "Box",
      p.strips
        ? `${p.strips} sachets · 1 strip each`
        : "1 strip per sachet · Count pending",
    ],
    ["Flavour", p.flavour || pending],
    [
      "Ingredients shown",
      p.ingredients.map((i) => i.filter(Boolean).join(" · ")).join(", ") ||
        pending,
    ],
    ["Full formula, serving size & %RDA", pending],
    ["Plant parts & botanical cautions", pending],
    ["Intended audience", pending],
    ["Use, timing & duration", pending],
    ["Warnings, interactions & storage", pending],
  ];
}

// The two illustrations in Our Story pair the crescent and the iris.
export const featured = products.slice(0, 2);

export const ingredientKey = (name: string) =>
  name.toLowerCase().replaceAll(" ", "-");
