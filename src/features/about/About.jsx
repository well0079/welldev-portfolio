import Section from "@/components/layout/Section";
import MaxWidth from "@/components/layout/MaxWidth";
import SplitLayout from "@/components/layout/SplitLayout";
import BackgroundEngine from "@/components/effects/BackgroundEngine";
import IntroColumn from "./components/IntroColumn";
import VisualColumn from "./components/VisualColumn";
import Principles from "./components/Principles";
import TechStack from "./components/TechStack";
import { aboutContent } from "./config/about-content";
export default function About() {
  return (
    <Section id="about" ariaLabel={aboutContent.ariaLabel} className="dark py-24 lg:py-32">
      <BackgroundEngine />
      <MaxWidth className="relative z-10 flex flex-col gap-24">
        <SplitLayout><IntroColumn /><div className="hidden lg:block"><VisualColumn /></div></SplitLayout>
        <Principles /><TechStack />
      </MaxWidth>
    </Section>
  );
}