import { Cpu, Network, ScanLine } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <Reveal>
          <SectionHeading
            label="The engineer behind the work"
            title="An engineering mindset. A wider perspective."
          />
        </Reveal>
        <div className="about-layout grid grid-cols-[1.2fr_1fr] gap-[100px] max-[1200px]:gap-[60px] max-[700px]:grid-cols-1 max-[700px]:gap-[38px]">
          <Reveal>
            <p className="large-copy">
              Good software starts with understanding the system around it.
            </p>
            <p className="body-copy">{profile.bio}</p>
            <p className="body-copy">
              My interests connect software development and architecture with
              intelligent systems, machine learning, distributed computing,
              cybersecurity and IT infrastructure. They reflect a continuing
              effort to understand how reliable systems are designed, built and
              maintained.
            </p>
          </Reveal>
          <Reveal className="principles" delay={0.1}>
            {[
              {
                icon: Cpu,
                title: "Build with intent",
                text: "Reliable software, clear architecture and maintainable foundations.",
              },
              {
                icon: Network,
                title: "Think in systems",
                text: "An interest in the connections between applications, people and infrastructure.",
              },
              {
                icon: ScanLine,
                title: "Keep investigating",
                text: "Research-led curiosity and an ongoing commitment to learning.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div className="principle" key={title}>
                <Icon size={21} strokeWidth={1.4} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
        {standalone && (
          <p className="editorial-note">
            From practical infrastructure support to software development and
            postgraduate study, this journey brings different parts of
            engineering into the same frame.
          </p>
        )}
      </div>
    </section>
  );
}
