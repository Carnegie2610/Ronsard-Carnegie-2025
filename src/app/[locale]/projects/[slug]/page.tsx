import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug } from "@/lib/projects-data";

// No generateStaticParams: the locale is read from cookies in src/i18n/request.ts,
// so a prerendered route fails at runtime ("changed from static to dynamic").

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col w-full py-10 px-4 max-w-4xl mx-auto">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-body text-sm mb-8 w-fit">
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Link>

      <div className="relative w-full h-72 md:h-96 rounded-[2.5rem] overflow-hidden border border-border/40">
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <span className="absolute top-6 left-6 px-4 py-1.5 rounded-full text-xs font-semibold bg-background/80 backdrop-blur-xl border border-primary/20 text-foreground">
          {project.category}
        </span>
        <span className="absolute top-6 right-6 px-4 py-1.5 rounded-full text-xs font-semibold bg-background/80 backdrop-blur-xl border border-primary/20 text-foreground">
          {project.role}
        </span>
      </div>

      <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight mt-10">
        {project.name}
      </h1>

      <div className="space-y-6 font-body text-muted-foreground text-lg leading-relaxed mt-8">
        <p>
          <strong className="text-foreground">The Problem:</strong>{" "}
          {project.problem}
        </p>
        <p>
          <strong className="text-foreground">Solution & Role:</strong>{" "}
          {project.solution}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-8">
        {project.tools.map((tool) => (
          <span
            key={tool}
            className="px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/10 text-primary">
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}
