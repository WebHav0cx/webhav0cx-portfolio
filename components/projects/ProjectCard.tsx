import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectScreenshot } from "@/components/projects/ProjectScreenshot";
import { ExternalLink } from "lucide-react";
import { validateProjectUrl } from "@/lib/project-url";
import { Reveal } from "@/components/ui/Reveal";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const deployment = validateProjectUrl(project.deploymentUrl)?.href;
  return (
    <Reveal
      className={`project-feature ${index % 2 ? "project-reversed" : ""}`}
    >
      <Link
        className="project-visual-link"
        href={`/projects/${project.slug}`}
        aria-label={`Explore the ${project.name} case study`}
      >
        <ProjectScreenshot project={project} />
      </Link>
      <div className="project-feature-copy">
        <p className="eyebrow">{project.category}</p>
        <h3>
          <Link href={`/projects/${project.slug}`}>
            {project.name}
            <span className="accent">.</span>
          </Link>
        </h3>
        <p>{project.summary}</p>
        <div className="project-topics">
          {(project.slug === "nexus"
            ? [
                "Multi-role experiences",
                "School operations",
                "Connected workflows",
              ]
            : ["Healthcare identity", "Provider discovery", "Interoperability"]
          ).map((topic) => (
            <span key={topic}>{topic}</span>
          ))}
        </div>
        <Link
          className="text-link project-case-link"
          href={`/projects/${project.slug}`}
        >
          Explore case study <span className="link-line" aria-hidden="true" />
        </Link>
        {deployment && (
          <a
            className="text-link project-live-link"
            href={deployment}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} application (opens in a new tab)`}
          >
            Open application <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </Reveal>
  );
}
