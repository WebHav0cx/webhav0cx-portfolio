"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { navigation } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("Home");
  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry)
          setActive(
            entry.target.id === "home"
              ? "Home"
              : entry.target.id[0].toUpperCase() + entry.target.id.slice(1),
          );
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 },
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);
  function close() {
    dialog.current?.close();
  }
  function selected(label: string) {
    return pathname === "/"
      ? label === active
      : pathname.startsWith(`/${label.toLowerCase()}`);
  }
  return (
    <>
      <header className="site-header">
        <div className="nav-shell container">
          <Link href="/" className="brand" aria-label="WebHav0cx home">
            <span className="brand-symbol" aria-hidden="true">
              w<span>.</span>
            </span>
            <span>
              webhav0cx<span className="brand-suffix"> /</span>
            </span>
          </Link>
          <nav aria-label="Main navigation" className="desktop-nav">
            {navigation.map((item) => (
              <Link
                href={item.href}
                key={item.label}
                className={selected(item.label) ? "is-active" : ""}
                aria-current={selected(item.label) ? "location" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <ThemeToggle />
            <button
              type="button"
              className="icon-button mobile-menu-button"
              aria-label="Open navigation"
              aria-haspopup="dialog"
              onClick={() => dialog.current?.showModal()}
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dialog}
        className="mobile-dialog"
        aria-label="Navigation menu"
        onClick={(event) => {
          if (event.target === dialog.current) close();
        }}
      >
        <div className="mobile-dialog-content">
          <div className="mobile-dialog-top">
            <span className="eyebrow">webhav0cx / navigation</span>
            <button
              type="button"
              className="icon-button"
              aria-label="Close navigation"
              onClick={close}
            >
              <X size={22} />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link href={item.href} key={item.label} onClick={close}>
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="mono muted">Engineering with intention.</p>
        </div>
      </dialog>
    </>
  );
}
