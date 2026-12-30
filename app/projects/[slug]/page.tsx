import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, getProject } from "@/data/projects";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import { pageMetadata, JsonLd, siteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project
    ? pageMetadata(
        `${project.name} — ${project.category}`,
        project.summary,
        `/projects/${project.slug}`,
      )
    : { title: "Project not found", robots: { index: false, follow: false } };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const nextProject =
    projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.name,
          description: project.summary,
          url: `${siteUrl}/projects/${project.slug}`,
          about: project.category,
          author: { "@id": `${siteUrl}/#person` },
          isPartOf: { "@id": `${siteUrl}/#website` },
        }}
      />
      <ProjectCaseStudy project={project} nextProject={nextProject} />
    </>
  );
}
