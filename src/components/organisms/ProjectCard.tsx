import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/projects-data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="flex flex-col rounded-[2.5rem] border border-border/40 bg-card overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-300 group">
      <div className="relative w-full h-56 md:h-64">
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <span className="absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-semibold bg-background/80 backdrop-blur-xl border border-primary/20 text-foreground">
          {project.category}
        </span>
        <span className="absolute top-4 right-4 px-4 py-1.5 rounded-full text-xs font-semibold bg-background/80 backdrop-blur-xl border border-primary/20 text-foreground">
          {project.role}
        </span>
      </div>

      <div className="flex flex-col gap-6 p-8 md:p-10">
        <h3 className="text-3xl font-heading font-bold text-foreground group-hover:text-primary transition-colors">
          {project.name}
        </h3>
        <div className="space-y-4 font-body text-muted-foreground text-lg leading-relaxed">
          <p>
            <strong className="text-foreground">The Problem:</strong>{" "}
            {project.problem}
          </p>
          <p>
            <strong className="text-foreground">Solution & Role:</strong>{" "}
            {project.solution}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/10 text-primary pointer-events-none">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
