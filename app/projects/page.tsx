import { PageIntro } from "@/components/layout/PageIntro";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Contact } from "@/components/sections/Contact";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import { pageSeo } from "@/data/seo";

export const metadata = pageMetadata(
  pageSeo.projects.title,
  pageSeo.projects.description,
  "/projects",
);
export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        label="Project index"
        title="Engineering in context"
        description="Explore Nexus and MedAtlas through project overviews and interactive previews of the deployed applications."
      />
      <section className="section">
        <div className="container featured-projects">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>
      <Contact />
    </>
  );
}
