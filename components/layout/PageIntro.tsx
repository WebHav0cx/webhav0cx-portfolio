import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro section-grid">
      <div className="container">
        <Link href="/" className="breadcrumb mono">
          WebHav0cx / {label}
        </Link>
        <Reveal>
          <p className="eyebrow">{label}</p>
          <h1>
            {title}
            <span className="accent">.</span>
          </h1>
          <p>{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
