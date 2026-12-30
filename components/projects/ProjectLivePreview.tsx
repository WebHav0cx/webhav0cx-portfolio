"use client";

import { useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  LoaderCircle,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { BrowserFrame } from "@/components/projects/BrowserFrame";
import { ProjectScreenshot } from "@/components/projects/ProjectScreenshot";
import { validateProjectUrl } from "@/lib/project-url";

type Phase =
  | "snapshot"
  | "checking"
  | "loading"
  | "ready"
  | "restricted"
  | "unavailable";
type Device = "desktop" | "mobile";

function LiveViewport({
  url,
  title,
  device,
  onLoad,
  onError,
}: {
  url: string;
  title: string;
  device: Device;
  onLoad: () => void;
  onError: () => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setWidth(element.clientWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const size =
    device === "mobile"
      ? { width: 390, height: 780 }
      : { width: 1280, height: 800 };
  return (
    <div
      ref={viewport}
      className={`live-viewport viewport-${device}`}
      style={{ aspectRatio: `${size.width} / ${size.height}` }}
    >
      <iframe
        src={url}
        title={`${title} live application — ${device} preview`}
        width={size.width}
        height={size.height}
        style={{ transform: `scale(${width / size.width})` }}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        referrerPolicy="no-referrer"
        loading="lazy"
        onLoad={onLoad}
        onError={onError}
      />
    </div>
  );
}

export function ProjectLivePreview({ project }: { project: Project }) {
  const [phase, setPhase] = useState<Phase>("snapshot");
  const [device, setDevice] = useState<Device>("desktop");
  const [attempt, setAttempt] = useState(0);
  const url = validateProjectUrl(project.deploymentUrl)?.href;
  const live = phase === "loading" || phase === "ready";
  useEffect(() => {
    if (!attempt) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      controller.abort();
      setPhase("unavailable");
    }, 12000);
    void fetch(`/api/project-preview/${project.slug}/status`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Preview check unavailable");
        const status = await response.json();
        if (controller.signal.aborted) return;
        setPhase(
          status.available === true
            ? status.embeddable === true
              ? "loading"
              : "restricted"
            : "unavailable",
        );
      })
      .catch(() => {
        if (!controller.signal.aborted) setPhase("unavailable");
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [attempt, project.slug]);
  useEffect(() => {
    if (phase !== "loading") return;
    const timer = window.setTimeout(() => setPhase("unavailable"), 15000);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const load = () => {
    setPhase("checking");
    setAttempt((value) => value + 1);
  };
  if (!url)
    return (
      <p className="preview-message">The deployment URL is not configured.</p>
    );
  return (
    <div className="live-project">
      <div className="live-actions">
        <div
          className="preview-devices"
          role="group"
          aria-label={`${project.name} preview viewport`}
        >
          <button
            type="button"
            aria-pressed={device === "desktop"}
            onClick={() => setDevice("desktop")}
          >
            <Monitor size={15} aria-hidden="true" />
            Desktop
          </button>
          <button
            type="button"
            aria-pressed={device === "mobile"}
            onClick={() => setDevice("mobile")}
          >
            <Smartphone size={15} aria-hidden="true" />
            Mobile
          </button>
        </div>
        <a
          className="preview-open"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name} application (opens in a new tab)`}
        >
          Open application
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
      <div
        className="live-preview-content"
        aria-busy={phase === "checking" || phase === "loading"}
      >
        {live ? (
          <BrowserFrame url={url} className="live-browser">
            <LiveViewport
              url={url}
              title={project.name}
              device={device}
              onLoad={() =>
                setPhase((current) =>
                  current === "loading" ? "ready" : current,
                )
              }
              onError={() =>
                setPhase((current) =>
                  current === "loading" || current === "ready"
                    ? "unavailable"
                    : current,
                )
              }
            />
            {phase === "loading" && (
              <div className="live-loading" role="status">
                <LoaderCircle size={20} aria-hidden="true" />
                Loading {project.name}…
              </div>
            )}
          </BrowserFrame>
        ) : (
          <>
            <ProjectScreenshot project={project} />
            {(phase === "snapshot" || phase === "checking") && (
              <div className="live-start">
                <button
                  type="button"
                  className="button button-primary"
                  onClick={load}
                  disabled={phase === "checking"}
                >
                  {phase === "checking" ? (
                    <>
                      <LoaderCircle size={16} aria-hidden="true" />
                      Checking availability…
                    </>
                  ) : (
                    <>
                      Explore live preview
                      <ExternalLink size={15} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
      <div className="live-caption">
        {phase === "ready" && (
          <>
            <p>If the application does not appear, open it in a new tab.</p>
            <button
              type="button"
              className="text-link"
              onClick={() => {
                setPhase("snapshot");
                setAttempt(0);
              }}
            >
              <X size={13} aria-hidden="true" />
              Close live preview
            </button>
          </>
        )}
        {(phase === "restricted" || phase === "unavailable") && (
          <div className="preview-message" role="status">
            <p>
              {phase === "restricted"
                ? "This deployment does not allow an embedded preview. You can open the full application in a new tab."
                : "The live preview is temporarily unavailable or taking too long to load. The saved preview remains available."}
            </p>
            {phase === "unavailable" && (
              <button type="button" className="text-link" onClick={load}>
                Try live preview again
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
