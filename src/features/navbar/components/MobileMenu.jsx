import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";
import MobileNavigation from "./MobileNavigation";
import { navigation } from "../config/navigation";
const socialIcons = { github: Github, linkedin: Linkedin, mail: Mail };
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return (
    <div className="lg:hidden">
      <button onClick={() => setOpen(true)} aria-label="Abrir menu"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/40 text-foreground backdrop-blur-sm">
        <Menu className="h-5 w-5" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <motion.div className="absolute inset-0 bg-background/95 shadow-2xl backdrop-blur-2xl" />
            <div className="relative flex h-full flex-col px-6 py-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-foreground">{navigation.brand}</span>
                <button onClick={() => setOpen(false)} aria-label="Fechar menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/40 text-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-1 flex-col justify-center gap-8">
                <MobileNavigation onNavigate={() => setOpen(false)} />
                <div className="flex flex-col gap-4">
                  <GlowButton href={navigation.cta.href} className="w-full justify-center">{navigation.cta.label}</GlowButton>
                  <div className="flex items-center justify-center gap-3">
                    {navigation.socials.map((s) => { const Icon = socialIcons[s.icon]; return (
                      <a key={s.label} href={s.href} aria-label={s.label} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/40 text-muted-foreground transition-colors hover:text-foreground">
                        <Icon className="h-4 w-4" />
                      </a>
                    ); })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}