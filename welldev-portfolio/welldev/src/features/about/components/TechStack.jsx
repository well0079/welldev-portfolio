import { motion, useReducedMotion } from "framer-motion";
import Chip from "@/components/ui/Chip";
import { aboutContent } from "../config/about-content";
export default function TechStack() {
  const reduced = useReducedMotion();
  const { stackTitle, stack } = aboutContent;
  return (
    <div>
      <motion.h3 initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}
        className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">{stackTitle}</motion.h3>
      <div className="flex flex-wrap gap-3">
        {stack.map((tech, i) => (
          <motion.div key={tech} initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.4, delay: i * 0.05 }}
            whileHover={reduced ? undefined : { y: -3 }}>
            <Chip className="px-4 py-2 text-sm text-foreground shadow-glow">{tech}</Chip>
          </motion.div>
        ))}
      </div>
    </div>
  );
}