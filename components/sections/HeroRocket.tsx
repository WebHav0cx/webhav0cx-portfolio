"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import { createRocketFlight } from "@/lib/rocket-flight";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribe(onChange: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
function reducedMotionSnapshot() {
  return window.matchMedia(motionQuery).matches;
}
function serverSnapshot() {
  return false;
}

/** A generated flight with multiple turns and circles, then one exit to the opposite edge. */
export function HeroRocket() {
  const rocket = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const [flying, setFlying] = useState(false);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribe,
    reducedMotionSnapshot,
    serverSnapshot,
  );

  useEffect(() => {
    if (reducedMotion) {
      started.current = true;
      const stop = requestAnimationFrame(() => setFlying(false));
      return () => cancelAnimationFrame(stop);
    }
    if (started.current) return;
    let active = true;
    let entrance = 0;
    void document.fonts.ready.then(() => {
      if (!active) return;
      entrance = requestAnimationFrame(() => {
        const element = rocket.current;
        const frame = element?.closest<HTMLElement>(".hero");
        if (!element || !frame || !active) return;
        const bounds = frame.getBoundingClientRect();
        let previous: string | null = null;
        try {
          previous = sessionStorage.getItem("portfolio:rocket-route");
        } catch {
          /* Storage is optional. */
        }
        const flight = createRocketFlight(
          {
            left: bounds.left,
            width: window.innerWidth,
            height: bounds.height,
          },
          previous,
        );
        try {
          sessionStorage.setItem("portfolio:rocket-route", flight.signature);
        } catch {
          /* Storage is optional. */
        }
        element.style.setProperty("--rocket-route", flight.path);
        element.style.setProperty("--flight-duration", `${flight.duration}ms`);
        started.current = true;
        setFlying(true);
      });
    });
    return () => {
      active = false;
      cancelAnimationFrame(entrance);
    };
  }, [reducedMotion]);

  return (
    <>
      <div
        ref={rocket}
        className={`hero-rocket${paused ? " is-paused" : ""}`}
        data-flight={flying && !reducedMotion ? "flying" : "idle"}
        aria-hidden="true"
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setFlying(false);
        }}
      >
        <span className="rocket-trail" />
        <span className="rocket-smoke smoke-one" />
        <span className="rocket-smoke smoke-two" />
        <svg width="72" height="32" viewBox="0 0 72 32" fill="none">
          <path
            className="rocket-flame"
            d="m15 11-14 5 14 5Z"
            fill="var(--accent)"
          />
          <path d="m20 8-8-7 21 4M20 24l-8 7 21-4" fill="var(--accent)" />
          <path
            d="M14 8C31 2 52 5 69 16 52 27 31 30 14 24Z"
            fill="var(--foreground)"
          />
          <path d="M55 8c5 2 10 5 14 8-4 3-9 6-14 8Z" fill="var(--accent)" />
          <circle
            cx="40"
            cy="16"
            r="5.5"
            fill="var(--background)"
            stroke="var(--accent)"
            strokeWidth="2"
          />
          <path d="M20 11v10" stroke="var(--background)" strokeWidth="2" />
        </svg>
      </div>
      {flying && !reducedMotion && (
        <button
          type="button"
          className="rocket-motion-toggle"
          aria-label={
            paused ? "Resume rocket animation" : "Pause rocket animation"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
          <span>{paused ? "Resume rocket" : "Pause rocket"}</span>
        </button>
      )}
    </>
  );
}
