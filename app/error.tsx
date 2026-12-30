"use client";
import Link from "next/link";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container error-page">
      <p className="eyebrow">An unexpected interruption</p>
      <h1>
        Let’s reconnect<span className="accent">.</span>
      </h1>
      <p>This page couldn’t load. Try again or return to the homepage.</p>
      <div className="hero-actions">
        <button type="button" className="button button-primary" onClick={reset}>
          Try again
        </button>
        <Link className="button button-secondary" href="/">
          Return home
        </Link>
      </div>
    </section>
  );
}
