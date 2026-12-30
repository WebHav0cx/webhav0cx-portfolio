import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectScreenshot } from "@/components/projects/ProjectScreenshot";
import { ProjectLivePreview } from "@/components/projects/ProjectLivePreview";
import { Reveal } from "@/components/ui/Reveal";
import { Contact } from "@/components/sections/Contact";

const contents = [
  { id: "overview", label: "Overview" },
  { id: "live-preview", label: "Live application" },
];

export function ProjectCaseStudy({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project;
}) {
  return (
    <>
      <section className="case-hero section-grid">
        <div className="container">
          <Link className="breadcrumb mono" href="/projects">
            Projects / {project.name}
          </Link>
          <p className="eyebrow">{project.category}</p>
          <Reveal>
            <h1>
              {project.name}
              <span className="accent">.</span>
            </h1>
            <p className="case-statement">{project.statement}</p>
          </Reveal>
          <div className="case-meta">
            <span className="mono">{project.status}</span>
            <span className="mono">Engineering case study</span>
          </div>
          <ProjectScreenshot key={project.slug} project={project} large />
        </div>
      </section>
      <div className="container case-layout">
        <aside className="case-sidebar">
          <nav aria-label="Case study contents">
            <p className="eyebrow">In this case study</p>
            {contents.map((item) => (
              <a href={`#${item.id}`} key={item.id}>
                {item.label}
              </a>
            ))}
          </nav>
        </aside>
        <article className="case-article">
          <section id="overview" className="story-section">
            <p className="eyebrow">Context</p>
            <h2>The overview.</h2>
            <p className="story-lead">{project.overview}</p>
          </section>
          <section id="live-preview" className="story-section">
            <p className="eyebrow">Explore the deployment</p>
            <h2>See it in action.</h2>
            <p>
              Explore the deployed application in a desktop or mobile viewport,
              or open it in a new tab.
            </p>
            <ProjectLivePreview key={project.slug} project={project} />
          </section>
        </article>
      </div>
      <section className="next-project">
        <div className="container">
          <p className="eyebrow">Continue exploring</p>
          <Link href={`/projects/${nextProject.slug}`}>
            <span>
              {nextProject.name}
              <span className="accent">.</span>
            </span>
            <span className="mono">{nextProject.category}</span>
          </Link>
        </div>
      </section>
      <Contact />
    </>
  );
}
