import { motion, useReducedMotion } from "framer-motion";
export default function FloatingParticles({ count = 14, className = "" }) {
  const reduced = useReducedMotion();
  if (reduced) return null;
  const dots = Array.from({ length: count }, (_, i) => ({
    left: `${(i * 37) % 100}%`, size: i % 3 === 0 ? 6 : 4, duration: 8 + (i % 5), delay: (i % 7) * 0.8,
  }));
  return (
    <div aria-hidden className={`absolute inset-0 overflow-hidden ${className}`}>
      {dots.map((d, i) => (
        <motion.span key={i} className="absolute rounded-full bg-primary opacity-40"
          style={{ left: d.left, bottom: "-10px", width: d.size, height: d.size }}
          animate={{ y: [0, -600], opacity: [0, 0.6, 0] }}
          transition={{ duration: d.duration, repeat: Infinity, ease: "linear", delay: d.delay }} />
      ))}
    </div>
  );
}