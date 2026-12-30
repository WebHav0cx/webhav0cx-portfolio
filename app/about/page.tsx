import { PageIntro } from "@/components/layout/PageIntro";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { pageMetadata } from "@/lib/seo";
import { pageSeo } from "@/data/seo";
export const metadata = pageMetadata(
  pageSeo.about.title,
  pageSeo.about.description,
  "/about",
);
export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About"
        title="Curiosity, made practical"
        description="Software engineering, an academic foundation and an interest in how systems work together."
      />
      <About standalone />
      <Education />
      <Contact />
    </>
  );
}
