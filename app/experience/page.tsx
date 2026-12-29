import { Portraits } from "../portraits";
import { CollectionSelection } from "../selection";
import { Opening } from "../hero";
import { Range, Instructions, Labels } from "../shared";
export const metadata = { title: "The strip experience" };

export default function Experience() {
  return (
    <>
      <CollectionSelection>
        <Opening />
        <Range />
      </CollectionSelection>
      <Instructions defer />
      <Portraits />
      <Labels />
    </>
  );
}
