import { motion, useReducedMotion } from "framer-motion";
import CodeWindow from "@/components/ui/CodeWindow";
import GlassCard from "@/components/ui/GlassCard";
import Chip from "@/components/ui/Chip";
import BlurCircle from "@/components/primitives/BlurCircle";
import Parallax from "@/components/effects/Parallax";
import FloatingParticles from "@/components/effects/FloatingParticles";
import { heroScene } from "../config/hero-scene";
const chipLayout = [{ className: "top-2 right-4", delay: 0 },{ className: "bottom-16 -left-10", delay: 1.2 },{ className: "top-1/2 -right-12", delay: 0.6 }];
export default function VisualScene() {
  const reduced = useReducedMotion();
  const { codeWindow, metrics, floatChips } = heroScene;
  return (
    <div className="relative flex w-full max-w-md items-center justify-center">
      <BlurCircle className="h-72 w-72 blur-3xl" color="primary" opacity={0.35} />
      <Parallax strength={8} className="relative z-10 w-full">
        <CodeWindow filename={codeWindow.filename} lines={codeWindow.lines} />
      </Parallax>
      {floatChips.map((label, i) => {
        const layout = chipLayout[i];
        if (!layout) return null;
        return (
          <motion.div key={label} className={`absolute z-20 ${layout.className}`}
            animate={reduced ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: layout.delay }}>
            <Chip className="shadow-glow">{label}</Chip>
          </motion.div>
        );
      })}
      <motion.div className="absolute -bottom-8 -left-6 z-20"
        animate={reduced ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}>
        <GlassCard className="px-4 py-3 shadow-glow">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent" />
            <div>
              <div className="font-mono text-xs text-muted-foreground">{metrics.label}</div>
              <div className="text-sm font-bold text-foreground">{metrics.value}</div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
      <FloatingParticles />
      <BlurCircle className="-bottom-12 h-24 w-3/4 blur-2xl" color="accent" opacity={0.25} shape="ellipse" />
    </div>
  );
}