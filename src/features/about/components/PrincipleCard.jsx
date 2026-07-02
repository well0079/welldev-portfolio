import { motion, useReducedMotion } from "framer-motion";
import { Gauge, Sparkles, Layers, Wand2, Smartphone, Plug } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Chip from "@/components/ui/Chip";
const icons = { gauge: Gauge, sparkles: Sparkles, layers: Layers, wand: Wand2, smartphone: Smartphone, plug: Plug };
export default function PrincipleCard({ principle, index }) {
  const reduced = useReducedMotion();
  const Icon = icons[principle.icon] ?? Sparkles;
  const num = String(index + 1).padStart(2, "0");
  return (
    <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.08 }}
      whileHover={reduced ? undefined : { y: -4 }}>
      <GlassCard className="group h-full p-5 transition-shadow duration-300 hover:shadow-glow">
        <Chip className="mb-4"><Icon className="mr-1.5 h-3.5 w-3.5" />{num}</Chip>
        <h3 className="text-base font-semibold text-foreground">{principle.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{principle.desc}</p>
      </GlassCard>
    </motion.div>
  );
}