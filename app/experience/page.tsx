import { PageIntro } from "@/components/layout/PageIntro";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { pageMetadata } from "@/lib/seo";
import { pageSeo } from "@/data/seo";
export const metadata = pageMetadata(
  pageSeo.experience.title,
  pageSeo.experience.description,
  "/experience",
);
export default function ExperiencePage() {
  return (
    <>
      <PageIntro
        label="Experience"
        title="Built across disciplines"
        description="Practical experience with applications, networks, security and technical infrastructure."
      />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
