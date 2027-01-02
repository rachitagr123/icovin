export const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://vbbiswqynxfwwynwgeny.supabase.co";
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_y2TNJ__KGmvVgR1DcA0nGw_nnJUABW3";
export const loginDomain = "icovin.in";
export const seedCatalog = [
  { slug: "snooz", name: "Snooz", price_paise: 79900, stock: 40, image: "/images/thumbnails/snooz.webp", goal: "Sleep & Relaxation", description: "An oral film with melatonin, L-theanine and chamomile extract." },
  { slug: "visionz", name: "Visionz", price_paise: 89900, stock: 40, image: "/images/thumbnails/visionz.webp", goal: "Screen Comfort", description: "An oral film with lutein, zeaxanthin and astaxanthin." },
  { slug: "sparkz", name: "Sparkz", price_paise: 69900, stock: 40, image: "/images/thumbnails/sparkz.webp", goal: "Energy & Focus", description: "A coffee-flavoured strip with caffeine, L-theanine and vitamins B6 and B12." },
  { slug: "wingz", name: "Wingz", price_paise: 84900, stock: 40, image: "/images/thumbnails/wingz.webp", goal: "Iron & Vitamins", description: "AB-Fortis microencapsulated iron, L-methylfolate and vitamins B12 and C in one strip." },
  { slug: "twelvz", name: "Twelvz", price_paise: 49900, stock: 40, image: "/images/thumbnails/twelvz.webp", goal: "Vitamin B12", description: "Each strip contains 1,500 mcg of vitamin B12 in the form of methylcobalamin." },
];
