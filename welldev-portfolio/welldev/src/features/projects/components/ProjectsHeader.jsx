import { ArrowRight } from "lucide-react";
import Chip from "@/components/ui/Chip";
import GradientText from "@/components/ui/GradientText";
import GlowButton from "@/components/ui/GlowButton";
import { projects } from "../config/projects-data";
export default function ProjectsHeader() {
  const { eyebrow, title, description, cta } = projects.section;
  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex flex-col gap-4">
        <Chip className="self-start">{eyebrow}</Chip>
        <h2 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
          {title.lead} <GradientText>{title.accent}</GradientText>
        </h2>
        <p className="max-w-xl text-muted-foreground">{description}</p>
      </div>
      <GlowButton variant="secondary" href={cta.href}>{cta.label}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></GlowButton>
    </div>
  );
}