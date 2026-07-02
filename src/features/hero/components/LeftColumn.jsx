import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import GradientText from "@/components/ui/GradientText";
import GlowButton from "@/components/ui/GlowButton";
import Chip from "@/components/ui/Chip";
import { heroContent } from "../config/hero-content";
import { techStack } from "../config/tech-stack";
const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } };
const item = { hidden: { opacity: 0, y: 20, filter: "blur(6px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
export default function LeftColumn() {
  const { status, headline, subtitle, description, primaryCta, secondaryCta } = heroContent;
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-start gap-6 text-left">
      <motion.div variants={item} className="mb-4"><StatusBadge text={status} /></motion.div>
      <motion.h1 variants={item} className="text-balance text-5xl font-bold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
        {headline.lead} <GradientText>{headline.accent}</GradientText>
      </motion.h1>
      <motion.p variants={item} className="text-lg font-medium text-foreground sm:text-xl">{subtitle}</motion.p>
      <motion.p variants={item} className="max-w-md text-pretty text-base text-muted-foreground">{description}</motion.p>
      <motion.div variants={item} className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <GlowButton href={primaryCta.href}>{primaryCta.label}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></GlowButton>
        <GlowButton href={secondaryCta.href} variant="secondary">{secondaryCta.label}</GlowButton>
      </motion.div>
      <motion.div variants={item} className="mb-8 flex flex-wrap gap-2">
        {techStack.slice(0, 6).map((tech) => <Chip key={tech}>{tech}</Chip>)}
      </motion.div>
    </motion.div>
  );
}