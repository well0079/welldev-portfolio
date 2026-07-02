import { Mail, Phone, Github } from "lucide-react";
import Section from "@/components/layout/Section";
import MaxWidth from "@/components/layout/MaxWidth";
import BackgroundEngine from "@/components/effects/BackgroundEngine";
import GlassCard from "@/components/ui/GlassCard";
import GradientText from "@/components/ui/GradientText";
import Chip from "@/components/ui/Chip";
import GlowButton from "@/components/ui/GlowButton";

export default function Contact() {
  return (
    <Section id="contact" ariaLabel="Contato" className="dark py-24 lg:py-32">
      <BackgroundEngine />
      <MaxWidth className="relative z-10">
        <div className="flex flex-col gap-4 mb-12">
          <Chip className="self-start">Contato</Chip>
          <h2 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
            Vamos trabalhar <GradientText>juntos.</GradientText>
          </h2>
          <p className="max-w-xl text-muted-foreground">Tem um projeto em mente? Me manda uma mensagem. Respondo rápido.</p>
        </div>
        <GlassCard className="p-8 border-l-2 border-primary">
          <div className="flex flex-col gap-4">
            <a href="mailto:wesly.dev.santos@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
              <Mail className="h-5 w-5 text-primary" />wesly.dev.santos@gmail.com
            </a>
            <a href="https://wa.me/5579996309795" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
              <Phone className="h-5 w-5 text-primary" />(79) 99630-9795
            </a>
            <a href="https://github.com/well0079" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
              <Github className="h-5 w-5 text-primary" />github.com/well0079
            </a>
          </div>
          <div className="mt-8 flex gap-3 flex-wrap">
            <GlowButton href="mailto:wesly.dev.santos@gmail.com">Enviar e-mail</GlowButton>
            <GlowButton href="https://wa.me/5579996309795" variant="secondary">WhatsApp</GlowButton>
          </div>
        </GlassCard>
      </MaxWidth>
    </Section>
  );
}