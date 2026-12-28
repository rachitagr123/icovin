import { Detail } from "../../detail";
import { products } from "../../data";
import { notFound } from "next/navigation";
type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  products.map(({ slug }) => ({ slug }));
async function find({ params }: Params) {
  const { slug } = await params;
  return products.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Params) {
  const p = await find(props);
  return {
    title: p.name,
    description: p.description,
    openGraph: {
      title: p.name + " · Icovin",
      description: p.description,
      images: ["/images/" + p.slug + ".webp"],
    },
  };
}
export default async function Page(props: Params) {
  return <Detail p={await find(props)} />;
}
