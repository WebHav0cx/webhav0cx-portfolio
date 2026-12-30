import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container error-page">
      <p className="eyebrow">404 / A missing connection</p>
      <h1>
        This path is
        <br />
        still unwritten<span className="accent">.</span>
      </h1>
      <p>
        The page you’re looking for doesn’t exist. There’s plenty to explore
        back at the beginning.
      </p>
      <Link className="button button-primary" href="/">
        Return home
      </Link>
    </section>
  );
}
