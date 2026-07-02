import { motion, useReducedMotion } from "framer-motion";
export default function AuroraLayer({ className = "" }) {
  const reduced = useReducedMotion();
  return (
    <>
      <motion.div className={`absolute -top-40 -left-32 h-[40rem] w-[40rem] rounded-full blur-3xl will-change-transform ${className}`}
        style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.18), transparent 70%)" }}
        animate={reduced ? undefined : { x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className={`absolute -bottom-40 -right-32 h-[36rem] w-[36rem] rounded-full blur-3xl will-change-transform ${className}`}
        style={{ background: "radial-gradient(circle, hsl(var(--accent) / 0.12), transparent 70%)" }}
        animate={reduced ? undefined : { x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} />
    </>
  );
}