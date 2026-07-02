import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import GlassCard from "@/components/ui/GlassCard";
import GlowButton from "@/components/ui/GlowButton";
import Chip from "@/components/ui/Chip";
import GradientText from "@/components/ui/GradientText";
import GridLayer from "@/components/effects/GridLayer";
import Parallax from "@/components/effects/Parallax";
import BlurCircle from "@/components/primitives/BlurCircle";
import Dot from "@/components/primitives/Dot";
function ProjectVisual({ project }) {
  const { accent, featured, title } = project;
  return (
    <div className={cn("relative w-full overflow-hidden bg-gradient-to-br transition-transform duration-500 group-hover:scale-[1.10]", accent, featured ? "aspect-[16/11] scale-[1.06]" : "aspect-[16/10] scale-[1.06]")}>
      <GridLayer className="opacity-20" />
      <BlurCircle className="h-40 w-40 -left-10 -top-10" color="primary" opacity={0.3} />
      {featured ? (
        <>
          <BlurCircle className="h-52 w-52 -right-12 -bottom-16" color="accent" opacity={0.25} />
          <div className="absolute left-4 top-4 flex gap-1.5"><Dot /><Dot /><Dot /></div>
          <GradientText className="absolute inset-0 flex items-center justify-center px-6 text-center text-2xl font-bold opacity-25 sm:text-3xl">{title}</GradientText>
          <GlassCard className="absolute bottom-4 left-4 right-4 p-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Dot pulse /> live</span>
              <span className="font-mono text-xs text-muted-foreground">v2.4</span>
            </div>
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {[40,65,30,80,55,90,45,70].map((h, i) => <span key={i} className="flex-1 rounded-sm bg-foreground/20" style={{ height: `${h}%` }} />)}
            </div>
          </GlassCard>
        </>
      ) : (
        <>
          <div className="absolute left-4 top-4 flex gap-1.5"><Dot /><Dot /></div>
          <GradientText className="absolute inset-0 flex items-center justify-center px-4 text-center text-xl font-bold opacity-25 sm:text-2xl">{title}</GradientText>
        </>
      )}
    </div>
  );
}
export default function ProjectCard({ project, index }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className="group relative min-h-full"
      initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: (index % 2) * 0.08 }}
      whileHover={reduced ? undefined : { y: -4 }}>
      <div className="pointer-events-none absolute -inset-px rounded-xl bg-gradient-to-br from-primary/40 to-accent/40 opacity-0 blur transition-opacity duration-500 group-hover:opacity-100" />
      <GlassCard className="relative flex min-h-full flex-col overflow-hidden p-0">
        <Parallax strength={4}><ProjectVisual project={project} /></Parallax>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <Chip>{project.category}</Chip>
          <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
          <p className="text-sm text-muted-foreground">{project.description}</p>
          <div className="flex flex-wrap gap-1.5">{project.technologies.map((t) => <Chip key={t}>{t}</Chip>)}</div>
          <div className="mt-auto flex items-center gap-3 pt-2">
            <GlowButton variant="secondary" href={project.liveDemo}>Ver projeto<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></GlowButton>
            <a href={project.repository} aria-label="Repositório" target="_blank" rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/40 text-muted-foreground transition-colors hover:text-foreground">
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}