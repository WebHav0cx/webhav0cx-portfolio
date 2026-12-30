import { exploring, skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <Reveal>
          <SectionHeading
            label="Technical toolkit"
            title="The tools behind the thinking."
            description="Frontend development with React, Next.js, Vue.js, JavaScript, TypeScript and Tailwind CSS, alongside state management, validation, networking and web application security."
          />
        </Reveal>
        <div className="skills-grid grid grid-cols-3 gap-x-[55px] gap-y-[45px] max-[1000px]:grid-cols-2 max-[1000px]:gap-[35px] max-[700px]:gap-x-[23px] max-[700px]:gap-y-[30px] max-[360px]:grid-cols-1">
          {skillGroups.map((group) => (
            <Reveal className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.note}</p>
              {group.items.length > 0 && (
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
        <Reveal className="exploring">
          <div>
            <span className="eyebrow">Currently exploring</span>
            <p>Learning is part of the practice.</p>
          </div>
          <div className="tags">
            {exploring.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
