import { cn } from "@/lib/utils";
import ProjectCard from "./ProjectCard";
import { projects } from "../config/projects-data";
export default function ProjectsGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
      {projects.items.map((project, i) => (
        <div key={project.id} className={cn("col-span-1 min-h-full", project.featured ? "lg:col-span-7" : "lg:col-span-5")}>
          <ProjectCard project={project} index={i} />
        </div>
      ))}
    </div>
  );
}