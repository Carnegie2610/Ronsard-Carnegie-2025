import { projects } from "@/lib/projects-data";
import ProjectCard from "@/components/organisms/ProjectCard";

export default function ProjectsPage() {
  return (
    <div className="flex flex-col w-full py-10 px-4 max-w-6xl mx-auto">
      <div className="text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
          Projects
        </h1>
        <p className="mt-4 font-body text-lg text-muted-foreground">
          A showcase of my recent work and open source contributions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
