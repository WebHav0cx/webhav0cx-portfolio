import Link from "next/link";
import { ArrowUpRight, FileText, CodeXml, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { HeroRocket } from "@/components/sections/HeroRocket";

export function Hero() {
  return (
    <section id="home" className="hero section-grid">
      <div className="container hero-container">
        <div className="hero-topline">
          <p className="eyebrow">
            <span className="label-line" />
            Software engineer & curious mind
          </p>
          <div className="hero-flight-control">
            <HeroRocket />
          </div>
        </div>
        <div className="hero-layout">
          <Reveal className="hero-copy">
            <p className="hero-name mono">
              HELLO, I&apos;M {profile.name.toUpperCase()}
            </p>
            <h1>
              Engineering ideas
              <br />
              into <span className="serif-accent">reliable</span>
              <br />
              <span className="hero-last-line">
                digital experiences<span className="accent">.</span>
              </span>
            </h1>
            <div className="hero-intro">
              <p className="hero-description">{profile.description}</p>
              <div className="hero-cta">
                <div className="hero-actions">
                  <Link className="button button-primary" href="/#projects">
                    Explore my work <CodeXml size={17} />
                  </Link>
                  <Link className="button button-secondary" href="/#contact">
                    Get in touch
                  </Link>
                </div>
                {profile.cv ? (
                  <a
                    className="text-link cv-link"
                    href={profile.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View CV (opens in a new tab)"
                  >
                    <FileText size={15} aria-hidden="true" />
                    View CV
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="cv-note mono">
                    <FileText size={14} aria-hidden="true" />
                    CV will be added soon
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        </div>
        <div className="hero-bottom">
          <div>
            <GraduationCap size={17} />
            <span>Computer Engineering graduate</span>
            <span className="hero-divider">/</span>
            <span>MSc Computer Science · University of Ibadan</span>
          </div>
          <a href="#about" className="scroll-cue mono">
            SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
