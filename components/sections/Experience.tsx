import { experience } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <Reveal>
          <SectionHeading
            label="Professional experience"
            title="Different environments. A connected foundation."
            description="Experience across application development, cybersecurity and the infrastructure that keeps technology working."
          />
        </Reveal>
        <div className="experience-list">
          {experience.map((item, index) => (
            <Reveal
              className="experience-row grid grid-cols-[1fr_1.15fr] gap-[70px] max-[1200px]:gap-10 max-[700px]:grid-cols-1 max-[700px]:gap-[25px]"
              key={item.organisation}
              delay={index * 0.05}
            >
              <div className="experience-company">
                <h3>{item.organisation}</h3>
                <p className="mono">{item.focus}</p>
              </div>
              <div className="experience-details">
                <h4>{item.role}</h4>
                <p>{item.description}</p>
                <div className="tags">
                  {item.technologies.map((technology) => (
                    <span className="tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
