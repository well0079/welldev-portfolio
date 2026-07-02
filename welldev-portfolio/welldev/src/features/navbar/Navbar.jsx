import { useState } from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import GlowButton from "@/components/ui/GlowButton";
import Logo from "./components/Logo";
import DesktopNavigation from "./components/DesktopNavigation";
import MobileMenu from "./components/MobileMenu";
import { navigation } from "./config/navigation";
const socialIcons = { github: Github, linkedin: Linkedin, mail: Mail };
export default function Navbar() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 20));
  return (
    <motion.nav initial={reduced ? false : { y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="dark fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className={cn("relative flex w-full max-w-3xl items-center justify-between gap-4 rounded-full border border-border px-4 transition-all duration-500 sm:px-5",
        scrolled ? "bg-card/70 py-2 shadow-glow backdrop-blur-xl" : "bg-card/50 py-2.5 backdrop-blur-md")}>
        <Logo />
        <DesktopNavigation />
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 lg:flex">
            {navigation.socials.map((s) => { const Icon = socialIcons[s.icon]; return (
              <a key={s.label} href={s.href} aria-label={s.label} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-card/60 hover:text-foreground">
                <Icon className="h-4 w-4" />
              </a>
            ); })}
          </div>
          <div className="hidden sm:block">
            <GlowButton href={navigation.cta.href}>{navigation.cta.label}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></GlowButton>
          </div>
          <MobileMenu />
        </div>
      </div>
    </motion.nav>
  );
}