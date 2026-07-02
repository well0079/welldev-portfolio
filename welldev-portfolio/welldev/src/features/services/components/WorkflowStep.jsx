import { motion, useReducedMotion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import Chip from "@/components/ui/Chip";
import Dot from "@/components/primitives/Dot";
export default function WorkflowStep({ step, index }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className="group min-h-full"
      initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.08 }}
      whileHover={reduced ? undefined : { y: -4 }}>
      <GlassCard className="relative flex min-h-full flex-col p-6 transition-shadow duration-300 hover:shadow-glow sm:px-7 sm:pt-7 sm:pb-6">
        <div className="pointer-events-none absolute inset-0 rounded-xl border border-primary/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative flex h-full flex-col gap-4">
          <Chip>{step.number}</Chip>
          <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
          <p className="text-sm text-muted-foreground">{step.description}</p>
          <Chip className="mt-auto self-start"><Dot pulse className="mr-1.5" />{step.result}</Chip>
        </div>
      </GlassCard>
    </motion.div>
  );
}