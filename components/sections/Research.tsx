import Link from "next/link";
import { FlaskConical } from "lucide-react";
import { research, researchInterests } from "@/data/research";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ResearchDiagram() {
  return (
    <div
      className="research-diagram"
      role="img"
      aria-label="Study scope: a Kaggle dataset, supervised learning using ANN and SVM, and pollution concentration prediction"
    >
      <div className="diagram-node">
        <span className="mono">DATA SOURCE</span>
        <strong>Kaggle dataset</strong>
      </div>
      <span className="diagram-connector" />
      <div className="model-pair">
        <div className="diagram-node">
          <span className="mono">NEURAL NETWORK</span>
          <strong>ANN</strong>
        </div>
        <div className="diagram-node">
          <span className="mono">SUPPORT VECTOR</span>
          <strong>SVM</strong>
        </div>
      </div>
      <span className="diagram-connector" />
      <div className="diagram-node">
        <span className="mono">RESEARCH OBJECTIVE</span>
        <strong>Concentration prediction</strong>
      </div>
    </div>
  );
}

export function Research() {
  return (
    <section id="research" className="section research-section">
      <div className="container">
        <Reveal>
          <SectionHeading
            label="Research & academic curiosity"
            title="Beyond implementation. Into investigation."
          />
        </Reveal>
        <Reveal className="research-feature">
          <div className="research-copy">
            <span className="research-kicker mono">
              <FlaskConical size={17} />
              Undergraduate research
            </span>
            <h3>{research.shortTitle}</h3>
            <p>{research.summary}</p>
            <div className="tags">
              <span className="tag">Supervised learning</span>
              <span className="tag">ANN</span>
              <span className="tag">SVM</span>
            </div>
            <Link href={`/research/${research.slug}`} className="text-link">
              Read the research overview
              <span className="link-line" aria-hidden="true" />
            </Link>
          </div>
          <div className="research-visual">
            <div className="neural-art" aria-hidden="true">
              <svg viewBox="0 0 300 220">
                <g className="neural-lines">
                  {[40, 110, 180].flatMap((y, i) =>
                    [30, 85, 140, 195].map((target, j) => (
                      <line
                        key={`a-${i}-${j}`}
                        x1="45"
                        y1={y}
                        x2="150"
                        y2={target}
                      />
                    )),
                  )}
                  {[30, 85, 140, 195].map((y, i) => (
                    <line key={`b-${i}`} x1="150" y1={y} x2="255" y2="110" />
                  ))}
                </g>
                <g className="neural-nodes">
                  {[40, 110, 180].map((y) => (
                    <circle key={`c-${y}`} cx="45" cy={y} r="9" />
                  ))}
                  {[30, 85, 140, 195].map((y) => (
                    <circle key={`d-${y}`} cx="150" cy={y} r="9" />
                  ))}
                  <circle cx="255" cy="110" r="12" />
                </g>
              </svg>
              <span className="mono">INPUT → MODEL → PREDICTION</span>
            </div>
            <p className="visual-footnote-inline mono">
              Illustrative model · not the experimental topology
            </p>
          </div>
        </Reveal>
        <div className="research-interests">
          <div>
            <p className="eyebrow">A developing direction</p>
            <h3>MSc research interests</h3>
            <p>
              Areas of curiosity and continued study, rather than completed
              publications or approved research projects.
            </p>
          </div>
          <div className="interest-list">
            {researchInterests.map((interest) => (
              <span key={interest}>{interest}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
