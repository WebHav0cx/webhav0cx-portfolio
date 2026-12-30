"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { BrowserFrame } from "@/components/projects/BrowserFrame";

export function ProjectScreenshot({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  const [fallback, setFallback] = useState(0);
  const sources = [
    `${project.preview.imageUrl}?v=${encodeURIComponent(project.preview.revision)}`,
    project.preview.fallbackImage,
    project.preview.placeholderImage,
  ];
  return (
    <figure className={`project-screenshot${large ? " screenshot-large" : ""}`}>
      <BrowserFrame url={project.deploymentUrl}>
        <div className="screenshot-surface">
          {fallback < sources.length ? (
            <Image
              src={sources[fallback]}
              alt={
                fallback === 2
                  ? `${project.name} preview unavailable`
                  : `${project.name} deployed landing page — automatically captured preview`
              }
              fill
              sizes={
                large
                  ? "(max-width: 700px) 100vw, 1280px"
                  : "(max-width: 700px) 100vw, 640px"
              }
              unoptimized
              onError={() => setFallback((value) => value + 1)}
            />
          ) : (
            <div className="screenshot-unavailable">
              <strong>{project.name}</strong>
              <span>Preview temporarily unavailable</span>
            </div>
          )}
        </div>
      </BrowserFrame>
      <figcaption className="mono">
        {fallback >= 2
          ? "Preview unavailable · explore the case study"
          : "DEPLOYED LANDING PAGE"}
      </figcaption>
    </figure>
  );
}
