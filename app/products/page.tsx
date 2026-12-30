import { pageMeta } from "../site";
import { CollectionGallery } from "./gallery";
import { Labels } from "../shared";
import "./panorama.css";

export const metadata = pageMeta(
  "/products/",
  "Collection",
  "Explore all five Icovin strips, their ingredients and the details on each box.",
);
export default function Products() {
  return (
    <>
      <CollectionGallery />
      <Labels />
    </>
  );
}
