import type { ReactNode } from "react";
import { LockKeyhole } from "lucide-react";

export function BrowserFrame({
  url,
  children,
  className = "",
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  let address = "Deployment preview";
  try {
    address = new URL(url).host;
  } catch {
    /* Invalid URLs receive a neutral label. */
  }
  return (
    <div className={`browser-frame ${className}`}>
      <div className="browser-toolbar">
        <span className="browser-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-address mono">
          <LockKeyhole size={10} aria-hidden="true" />
          {address}
        </span>
        <span className="browser-toolbar-end" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}
