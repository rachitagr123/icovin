import { Portraits } from "./portraits";
import { CollectionSelection } from "./selection";
import { Opening } from "./hero";
import { Range, Instructions, Labels } from "./shared";
export default function Home() {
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
