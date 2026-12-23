import { ArrowUpRight } from "lucide-react";
import { ProjectCardProps } from "../types";

function ProjectCard(project: ProjectCardProps) {
  const showLink =
    project.link && project.link !== "in-progress" && project.link !== "testing";

  return (
    <div className="grid gap-3 border-t border-line py-6 md:grid-cols-[0.22fr_0.78fr] md:gap-8">
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-quiet">
        {project.period}
      </p>
      <div>
        <h3 className="text-lg leading-6 text-ink">
          {project.title}
          <span className="mx-2 text-line">/</span>
          <span className="text-accent">{project.role}</span>
        </h3>
        <p className="mt-2 text-sm leading-6 text-quiet">{project.description}</p>
        {project.impact && (
          <p className="mt-2 text-sm leading-6 text-ink">{project.impact}</p>
        )}
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-quiet">
          {project.technologies.join(" · ")}
        </p>
        {showLink && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            View <ArrowUpRight size={11} />
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
