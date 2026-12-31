import { FilmExit } from "../learning";
import { pageMeta } from "../site";
import { PairStudy } from "./pair";
import { CollectionSelection } from "../selection";
import { Opening } from "../hero";
import { Range, Instructions, Labels } from "../shared";
import "./pair.css";
export const metadata = pageMeta(
  "/experience/",
  "The strip experience",
  "Choose a sachet and scroll to unwrap a strip, see how it dissolves and compare ingredients.",
);
export default function Experience() {
  return (
    <>
      <CollectionSelection>
        <Opening />
        <FilmExit />
        <Range />
        <Instructions defer />
        <PairStudy />
        <Labels />
        <FilmExit />
      </CollectionSelection>
    </>
  );
}
