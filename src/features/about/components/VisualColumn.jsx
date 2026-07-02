import { motion, useReducedMotion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import Dot from "@/components/primitives/Dot";
import BlurCircle from "@/components/primitives/BlurCircle";
import Parallax from "@/components/effects/Parallax";
import { aboutContent } from "../config/about-content";
export default function VisualColumn() {
  const reduced = useReducedMotion();
  const { timeline, metrics } = aboutContent;
  return (
    <div className="relative flex items-center justify-center">
      <BlurCircle className="h-64 w-64 blur-3xl" color="primary" opacity={0.25} />
      <Parallax strength={6} className="relative z-10 w-full">
        <GlassCard className="p-6 shadow-glow">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-success" />evolution.log
          </div>
          <div className="flex flex-col gap-4">
            {timeline.map((item, i) => (
              <div key={item.year} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <Dot />
                  {i < timeline.length - 1 && <span className="mt-1 w-px flex-1 bg-border" />}
                </div>
                <div className="pb-1">
                  <div className="font-mono text-xs text-primary">{item.year}</div>
                  <div className="text-sm font-semibold text-foreground">{item.title}</div>
                  <div className="text-xs text-muted-foreground">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </Parallax>
      {metrics.map((m, i) => (
        <motion.div key={m.label} className={`absolute z-20 ${i === 0 ? "-top-6 -right-8" : "-bottom-6 -left-8"}`}
          animate={reduced ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: i * 1.2 }}>
          <GlassCard className="px-4 py-3 shadow-glow">
            <div className="text-2xl font-bold text-foreground">{m.value}</div>
            <div className="text-xs text-muted-foreground">{m.label}</div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}