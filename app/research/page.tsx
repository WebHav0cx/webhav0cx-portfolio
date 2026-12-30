import { PageIntro } from "@/components/layout/PageIntro";
import { Research } from "@/components/sections/Research";
import { Contact } from "@/components/sections/Contact";
import { pageMetadata } from "@/lib/seo";
import { pageSeo } from "@/data/seo";
export const metadata = pageMetadata(
  pageSeo.research.title,
  pageSeo.research.description,
  "/research",
);
export default function ResearchPage() {
  return (
    <>
      <PageIntro
        label="Research"
        title="Questions worth exploring"
        description="Undergraduate research using Artificial Neural Networks and Support Vector Machines for gas-flaring pollution prediction, alongside developing MSc interests in software engineering."
      />
      <Research />
      <section className="container future-research">
        <p className="eyebrow">Looking ahead</p>
        <h2>Room for the next question.</h2>
        <p>
          Future research work will be added here as it develops. Current MSc
          interests are developing directions, rather than completed
          publications.
        </p>
      </section>
      <Contact />
    </>
  );
}
