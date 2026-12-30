import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { research } from "@/data/research";
import { ResearchDiagram } from "@/components/sections/Research";
import { Contact } from "@/components/sections/Contact";
import { pageMetadata, JsonLd, siteUrl } from "@/lib/seo";
import { undergraduateResearchTopics } from "@/data/seo";

export function generateStaticParams() {
  return [{ slug: research.slug }];
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  if ((await params).slug !== research.slug)
    return {
      title: "Research not found",
      robots: { index: false, follow: false },
    };
  return pageMetadata(
    "Gas-Flaring Pollution Prediction with ANN & SVM",
    research.summary,
    `/research/${research.slug}`,
  );
}
export default async function ResearchDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if ((await params).slug !== research.slug) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: research.title,
          description: research.summary,
          about: undergraduateResearchTopics.map((name) => ({
            "@type": "Thing",
            name,
          })),
          author: { "@id": `${siteUrl}/#person` },
          isPartOf: { "@id": `${siteUrl}/#website` },
          url: `${siteUrl}/research/${research.slug}`,
        }}
      />
      <section className="research-detail-hero section-grid">
        <div className="container">
          <Link href="/research" className="breadcrumb mono">
            Research / Undergraduate study
          </Link>
          <p className="eyebrow">{research.area}</p>
          <h1>
            {research.title}
            <span className="accent">.</span>
          </h1>
          <p>{research.summary}</p>
          <div className="tags">
            <span className="tag">Supervised learning</span>
            <span className="tag">ANN</span>
            <span className="tag">SVM</span>
            <span className="tag">Kaggle dataset</span>
          </div>
        </div>
      </section>
      <div className="container case-layout">
        <aside className="case-sidebar">
          <nav aria-label="Research contents">
            <p className="eyebrow">In this study</p>
            {research.sections.map((section) => (
              <a href={`#${section.id}`} key={section.id}>
                {section.title}
              </a>
            ))}
          </nav>
        </aside>
        <article className="case-article">
          <div className="content-note">
            <span className="mono">About this presentation</span>
            <p>
              This is a research overview based on the information supplied. The
              original report, dataset details, methodology and experimental
              results are required to complete the technical record.
            </p>
          </div>
          {research.sections.map((section) => (
            <section id={section.id} key={section.id} className="story-section">
              <h2>{section.title}.</h2>
              <p>{section.body}</p>
              {section.id === "methodology" && <ResearchDiagram />}
            </section>
          ))}
          <Link href="/research" className="text-link">
            Return to research index
          </Link>
        </article>
      </div>
      <Contact />
    </>
  );
}
