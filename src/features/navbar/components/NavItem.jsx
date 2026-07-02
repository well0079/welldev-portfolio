import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
export default function NavItem({ link, isActive, onHover, onClick }) {
  return (
    <motion.a href={link.href} onClick={onClick}
      onHoverStart={() => onHover(true)} onHoverEnd={() => onHover(false)}
      className={cn("relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
        isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
      {isActive && <motion.span layoutId="nav-active-pill" className="absolute inset-0 rounded-full bg-primary/10 shadow-glow" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
      <span className="relative z-10">{link.label}</span>
    </motion.a>
  );
}