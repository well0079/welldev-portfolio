import Chip from "@/components/ui/Chip";
import GradientText from "@/components/ui/GradientText";
import { services } from "../config/services-data";
export default function ServicesHeader() {
  const { eyebrow, title, description } = services.section;
  return (
    <div className="flex flex-col gap-4">
      <Chip className="self-start">{eyebrow}</Chip>
      <h2 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
        {title.lead} <GradientText>{title.accent}</GradientText>
      </h2>
      <p className="max-w-xl text-muted-foreground">{description}</p>
    </div>
  );
}