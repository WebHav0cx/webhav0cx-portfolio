"use client";

import {
  useId,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { Pause, Play, PartyPopper, Sparkles, X } from "lucide-react";
import { birthdayDateLabel, birthdayYear } from "@/lib/birthday";
import { birthdayWishes } from "@/data/birthday";

function subscribe(check: () => void) {
  // Recheck open tabs at the date boundary and when returning to the page.
  const timer = window.setInterval(check, 15_000);
  window.addEventListener("focus", check);
  document.addEventListener("visibilitychange", check);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", check);
    document.removeEventListener("visibilitychange", check);
  };
}

const serverSnapshot = () => "";
function subscribeVisibility(check: () => void) {
  document.addEventListener("visibilitychange", check);
  return () => document.removeEventListener("visibilitychange", check);
}
const visibleSnapshot = () => document.visibilityState !== "hidden";
const serverVisibleSnapshot = () => true;
const colors = ["#6b8ff0", "#d9a54b", "#ab87d1", "#65a6a8", "#d98996"];
const balloons = Array.from({ length: 22 }, (_, index) => ({
  direction: index % 3 === 0 ? "fall" : "rise",
  left: (index * 37 + 4) % 96,
  width: 36 + ((index * 13) % 30),
  delay: -((index * 1.73) % (index === 0 ? 22 : 14 + (index % 5))),
  duration: index === 0 ? 22 : 14 + (index % 5),
  drift: ((index * 29) % 140) - 70,
  color: colors[index % colors.length],
}));

const wishSlots = 6;

function BirthdayScene({ onDismiss }: { onDismiss: () => void }) {
  const id = useId();
  const [paused, setPaused] = useState(false);
  const pageVisible = useSyncExternalStore(
    subscribeVisibility,
    visibleSnapshot,
    serverVisibleSnapshot,
  );
  const [wishIndices, setWishIndices] = useState(() =>
    Array.from({ length: wishSlots }, (_, index) => index),
  );

  return (
    <section
      aria-label="Birthday celebration"
      className={`birthday-celebration${paused || !pageVisible ? " is-paused" : ""}`}
    >
      <div className="birthday-balloons" aria-hidden="true">
        {balloons.map((balloon, index) => (
          <div
            key={index}
            className={`birthday-balloon birthday-balloon--${balloon.direction}`}
            style={
              {
                left: `${balloon.left}%`,
                width: `${balloon.width}px`,
                color: balloon.color,
                "--balloon-delay": `${balloon.delay}s`,
                "--balloon-duration": `${balloon.duration}s`,
                "--balloon-drift": `${balloon.drift}px`,
              } as CSSProperties
            }
          >
            <svg viewBox="0 0 80 145" fill="none">
              <defs>
                <radialGradient id={`${id}-${index}`} cx=".3" cy=".24" r=".8">
                  <stop stopColor="white" stopOpacity=".65" />
                  <stop offset=".4" stopColor="currentColor" />
                  <stop offset="1" stopColor="currentColor" stopOpacity=".7" />
                </radialGradient>
              </defs>
              <path
                d="M40 7C18 7 7 23 9 43c2 19 17 35 31 43 14-8 29-24 31-43C73 23 62 7 40 7Z"
                fill={`url(#${id}-${index})`}
                stroke="currentColor"
                strokeOpacity=".45"
              />
              <path d="m40 85-5 8h10Z" fill="currentColor" />
              <path
                d="M40 93c-14 15 15 21 0 39-3 4-4 7-2 12"
                stroke="currentColor"
                strokeOpacity=".7"
                strokeWidth="1.2"
              />
              <path
                d="M22 25c-4 5-5 10-4 16"
                stroke="white"
                strokeOpacity=".65"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ))}
        <div className="birthday-wishes">
          {wishIndices.map((wishIndex, index) => (
            <div
              key={index}
              className={`birthday-floating-message birthday-wish-style-${index % 3}`}
              style={
                {
                  "--message-left": `${[4, 72, 28, 68, 8, 45][index]}%`,
                  "--message-drift": `${index % 2 === 0 ? 18 : -18}px`,
                  "--message-delay": `${-index * 6}s`,
                } as CSSProperties
              }
              onAnimationIteration={(event) => {
                if (event.target !== event.currentTarget) return;
                // Each slot owns a different sequence, so visible wishes stay
                // distinct. Text changes only as a card moves offscreen.
                setWishIndices((current) =>
                  current.map((value, slot) =>
                    slot === index
                      ? (value + wishSlots) % birthdayWishes.length
                      : value,
                  ),
                );
              }}
            >
              <span className="birthday-wish-label">
                <Sparkles size={15} aria-hidden="true" /> A birthday wish
              </span>
              <strong>{birthdayWishes[wishIndex].title}</strong>
              <span className="birthday-wish-text">
                {birthdayWishes[wishIndex].message}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="birthday-message">
        <PartyPopper className="birthday-icon" size={25} aria-hidden="true" />
        <div className="birthday-copy">
          <span className="mono">
            {birthdayDateLabel()} · A day to celebrate
          </span>
          <p role="status">
            Happy Birthday, <strong>WebHav0cx!</strong>
          </p>
        </div>
        <div className="birthday-actions">
          <button
            type="button"
            className="birthday-pause"
            aria-label={
              paused ? "Resume birthday balloons" : "Pause birthday balloons"
            }
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <button
            type="button"
            aria-label="Dismiss birthday celebration"
            onClick={onDismiss}
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

export function BirthdayCelebration() {
  // An empty server snapshot avoids date-related hydration mismatches and
  // lets statically generated pages celebrate without a yearly rebuild.
  const year = useSyncExternalStore(subscribe, birthdayYear, serverSnapshot);
  const [dismissedYear, setDismissedYear] = useState("");
  return year && year !== dismissedYear ? (
    <BirthdayScene key={year} onDismiss={() => setDismissedYear(year)} />
  ) : null;
}
