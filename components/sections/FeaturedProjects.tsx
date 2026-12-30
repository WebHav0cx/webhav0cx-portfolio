import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedProjects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-title-row">
          <Reveal>
            <SectionHeading
              label="Selected engineering work"
              title="Systems with a purpose."
              description="Two problem spaces. A closer look at the product thinking, workflows and engineering questions behind the work."
            />
          </Reveal>
          <Link href="/projects" className="text-link section-index-link">
            Project index <span className="mono">/ 02</span>
          </Link>
        </div>
        <div className="featured-projects">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
