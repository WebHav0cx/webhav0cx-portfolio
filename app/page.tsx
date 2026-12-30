import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Research } from "@/components/sections/Research";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { profile } from "@/data/profile";
import {
  pageSeo,
  engineeringTopics,
  undergraduateResearchTopics,
  researchTopics,
} from "@/data/seo";
import { JsonLd, pageMetadata, siteUrl } from "@/lib/seo";

export const metadata = pageMetadata(
  pageSeo.home.title,
  pageSeo.home.description,
  "/",
);
metadata.title = {
  absolute: pageSeo.home.title,
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": `${siteUrl}/#person`,
              name: profile.name,
              alternateName: profile.alias,
              url: siteUrl,
              jobTitle: "Software Engineer",
              description: profile.description,
              knowsAbout: [
                ...engineeringTopics,
                ...undergraduateResearchTopics,
              ],
              sameAs: Object.values(profile.socials).filter(Boolean),
              ...(profile.email ? { email: profile.email } : {}),
            },
            {
              "@type": "WebSite",
              "@id": `${siteUrl}/#website`,
              url: siteUrl,
              name: profile.alias,
              alternateName: `${profile.name}’s engineering portfolio`,
              description: pageSeo.home.description,
              inLanguage: "en",
              about: [
                "Software engineering",
                "Frontend development",
                ...researchTopics,
              ].map((name) => ({ "@type": "Thing", name })),
              author: { "@id": `${siteUrl}/#person` },
            },
          ],
        }}
      />
      <Hero />
      <About />
      <Experience />
      <FeaturedProjects />
      <Research />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
