import type { Project } from "@/content/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <a className={`project-card project-${project.accent}`} href={project.caseUrl ?? `/work/${project.slug}`}>
      <div className="project-cover">
        <img src={project.cover} alt="" loading="lazy" />
        <span className="project-number">0{index + 1}</span>
        <span className="project-open" aria-hidden="true">↗</span>
      </div>
      <div className="project-card-copy">
        <span className="eyebrow">{project.type}</span>
        <h3>{project.title}</h3>
        <p>{project.short}</p>
        <span className="project-methods">{project.methods}</span>
        <span className="project-read">Explore the full case study <span aria-hidden="true">↗</span></span>
      </div>
    </a>
  );
}
