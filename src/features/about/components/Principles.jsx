import PrincipleCard from "./PrincipleCard";
import { aboutContent } from "../config/about-content";
export default function Principles() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {aboutContent.principles.map((principle, i) => <PrincipleCard key={principle.title} principle={principle} index={i} />)}
    </div>
  );
}