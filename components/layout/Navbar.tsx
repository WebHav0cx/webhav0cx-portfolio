"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState, useEffect, type CSSProperties } from "react";
import { navigation } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const drawerAnimation = useRef<Animation | null>(null);
  const closing = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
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
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1001px)");
    function closeOnDesktop() {
      if (desktop.matches) dialog.current?.close();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      drawerAnimation.current?.cancel();
    };
  }, []);

  function open() {
    const panel = dialog.current;
    if (!panel || panel.open) return;
    closing.current = false;
    delete panel.dataset.closing;
    panel.showModal();
    setMenuOpen(true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      drawerAnimation.current = panel.animate(
        [{ transform: "translateX(100%)" }, { transform: "translateX(0)" }],
        { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }
  }

  function close() {
    const panel = dialog.current;
    if (!panel?.open || closing.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      panel.close();
      return;
    }
    // Reverse from the current position if dismissed during the entrance.
    const from = getComputedStyle(panel).transform;
    drawerAnimation.current?.cancel();
    closing.current = true;
    panel.dataset.closing = "true";
    const animation = panel.animate(
      [{ transform: from }, { transform: "translateX(100%)" }],
      { duration: 240, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" },
    );
    drawerAnimation.current = animation;
    void animation.finished.then(() => panel.close()).catch(() => {});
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
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              onClick={open}
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dialog}
        id="mobile-navigation"
        className="mobile-dialog"
        aria-label="Navigation menu"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => {
          drawerAnimation.current?.cancel();
          drawerAnimation.current = null;
          closing.current = false;
          setMenuOpen(false);
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            close();
        }}
      >
        <div className="mobile-dialog-content">
          <div className="mobile-dialog-top">
            <span className="brand">webhav0cx</span>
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
            {navigation.map((item, index) => (
              <Link
                href={item.href}
                key={item.label}
                onClick={close}
                className={selected(item.label) ? "is-active" : ""}
                aria-current={selected(item.label) ? "location" : undefined}
                style={{ "--item-index": index } as CSSProperties}
              >
                <span className="mobile-nav-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mobile-nav-name">{item.label}</span>
                <ArrowUpRight
                  className="mobile-nav-arrow"
                  size={20}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>
          <div className="mobile-dialog-bottom">
            <span className="eyebrow">Software · Systems · Research</span>
            <p>Engineering with intention.</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
