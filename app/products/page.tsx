import { CollectionGallery } from "./gallery";
import { Labels } from "../shared";
import "./panorama.css";

export const metadata = {
  title: "Products",
  description:
    "Explore five Icovin oral film designs, compare mockup ingredients and read provisional label details.",
};
export default function Products() {
  return (
    <>
      <CollectionGallery />
      <Labels />
    </>
  );
}
