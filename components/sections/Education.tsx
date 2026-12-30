import { GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="container education-layout grid grid-cols-[1fr_1.1fr] gap-[100px] max-[1200px]:gap-[65px] max-[1000px]:gap-[50px] max-[700px]:grid-cols-1 max-[700px]:gap-[35px]">
        <Reveal>
          <SectionHeading
            label="Academic Journey"
            title="A continuing education."
          />
          <p className="body-copy">
            Engineering fundamentals, practical experience and the questions
            that come next.
          </p>
        </Reveal>
        <div className="education-list">
          <Reveal className="education-item">
            <GraduationCap size={25} strokeWidth={1.4} />
            <div>
              <span className="mono education-status">Currently pursuing</span>
              <h3>MSc Computer Science</h3>
              <p>University of Ibadan</p>
              <span className="education-detail">
                Specialisation: Software Engineering
              </span>
            </div>
          </Reveal>
          <Reveal className="education-item">
            <GraduationCap size={25} strokeWidth={1.4} />
            <div>
              <span className="mono education-status muted">
                Undergraduate degree
              </span>
              <h3>{profile.undergraduate.qualification}</h3>
              <p>{profile.undergraduate.institution}</p>
              <span className="education-detail">
                Computer Engineering graduate
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
