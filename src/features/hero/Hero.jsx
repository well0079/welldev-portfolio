import BackgroundEngine from "@/components/effects/BackgroundEngine";
import HeroLayout from "@/components/layout/HeroLayout";
import LeftColumn from "./components/LeftColumn";
import VisualScene from "./components/VisualScene";
import ScrollHint from "./components/ScrollHint";
import { heroContent } from "./config/hero-content";
export default function Hero() {
  return (
    <HeroLayout ariaLabel={heroContent.ariaLabel} id="home"
      background={<BackgroundEngine />}
      left={<LeftColumn />} right={<VisualScene />} extras={<ScrollHint />} />
  );
}