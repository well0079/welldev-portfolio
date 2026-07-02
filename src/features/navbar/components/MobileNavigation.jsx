import { motion } from "framer-motion";
import { navigation } from "../config/navigation";
const container = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } } };
export default function MobileNavigation({ onNavigate }) {
  return (
    <motion.nav variants={container} initial="hidden" animate="show" className="flex flex-col gap-2">
      {navigation.links.map((link) => (
        <motion.a key={link.href} href={link.href} onClick={onNavigate} variants={item}
          className="rounded-xl px-4 py-3 text-2xl font-semibold text-foreground/80 transition-colors hover:bg-card/60 hover:text-foreground">
          {link.label}
        </motion.a>
      ))}
    </motion.nav>
  );
}