import Section from "@/components/layout/Section";
import MaxWidth from "@/components/layout/MaxWidth";
import BackgroundEngine from "@/components/effects/BackgroundEngine";
import ProjectsHeader from "./components/ProjectsHeader";
import ProjectsGrid from "./components/ProjectsGrid";
import { projects } from "./config/projects-data";
export default function Projects() {
  return (
    <Section id="projects" ariaLabel={projects.section.ariaLabel} className="dark py-24 lg:py-32">
      <BackgroundEngine />
      <MaxWidth className="relative z-10 flex flex-col gap-16"><ProjectsHeader /><ProjectsGrid /></MaxWidth>
    </Section>
  );
}