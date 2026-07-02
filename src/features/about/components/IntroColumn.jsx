import { motion, useReducedMotion } from "framer-motion";
import GradientText from "@/components/ui/GradientText";
import Chip from "@/components/ui/Chip";
import { aboutContent } from "../config/about-content";
export default function IntroColumn() {
  const reduced = useReducedMotion();
  const { eyebrow, title, intro, narrative, philosophy, highlights } = aboutContent;
  return (
    <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-6">
      <Chip className="self-start">{eyebrow}</Chip>
      <h2 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        {title.lead} <GradientText>{title.accent}</GradientText>
      </h2>
      <p className="text-lg text-muted-foreground">{intro}</p>
      <p className="text-pretty text-base text-muted-foreground/80">{narrative}</p>
      <blockquote className="border-l-2 border-primary/40 pl-4 text-lg font-medium text-foreground">{philosophy}</blockquote>
      <div className="flex flex-wrap gap-2">
        {highlights.map((h) => <Chip key={h} className="border-primary/30 text-foreground">{h}</Chip>)}
      </div>
    </motion.div>
  );
}