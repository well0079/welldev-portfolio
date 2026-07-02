import Section from "@/components/layout/Section";
import MaxWidth from "@/components/layout/MaxWidth";
import BackgroundEngine from "@/components/effects/BackgroundEngine";
import ServicesHeader from "./components/ServicesHeader";
import Workflow from "./components/Workflow";
import { services } from "./config/services-data";
export default function Services() {
  return (
    <Section id="services" ariaLabel={services.section.ariaLabel} className="dark py-24 lg:py-32">
      <BackgroundEngine />
      <MaxWidth className="relative z-10 flex flex-col gap-16"><ServicesHeader /><Workflow /></MaxWidth>
    </Section>
  );
}