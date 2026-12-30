import { profile } from "@/data/profile";
import { ExternalLink } from "lucide-react";

// Brand marks are custom SVGs: current Lucide releases no longer include brand icons.
function GithubMark() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.83c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.39.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}
function LinkedinMark() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10v7M12 17v-7m0 3a3 3 0 0 1 6 0v4" />
      <circle cx="8" cy="7" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SocialLinks({
  variant = "inline",
}: {
  variant?: "inline" | "contact";
}) {
  const entries = [
    { label: "GitHub", href: profile.socials.github, icon: <GithubMark /> },
    {
      label: "LinkedIn",
      href: profile.socials.linkedin,
      icon: <LinkedinMark />,
    },
    {
      label: "X",
      href: profile.socials.x,
      icon: (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26L22.827 21.75H16.17l-5.214-6.817-5.967 6.817H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
        </svg>
      ),
    },
  ].filter((entry) => entry.href);
  if (!entries.length) return null;
  return (
    <div
      className={`social-links${variant === "contact" ? " social-links-contact" : ""}`}
    >
      {entries.map((entry) => (
        <a
          key={entry.label}
          href={entry.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={entry.label}
          className={
            variant === "contact" ? "contact-channel social-channel" : undefined
          }
        >
          {variant === "contact" ? (
            <>
              <span className="channel-icon">{entry.icon}</span>
              <span className="channel-title">
                {entry.label === "X" ? "Connect on X" : entry.label}
              </span>
              <span className="channel-address">
                {entry.label === "X"
                  ? `@${new URL(entry.href).pathname.split("/").filter(Boolean)[0]}`
                  : new URL(entry.href).hostname}
                <span className="channel-hint">View profile</span>
              </span>
              <ExternalLink className="channel-external" size={16} />
            </>
          ) : (
            <>
              {entry.icon}
              <span>{entry.label === "X" ? "Connect on X" : entry.label}</span>
            </>
          )}
        </a>
      ))}
    </div>
  );
}
