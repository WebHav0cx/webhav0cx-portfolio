import Image from "next/image";
import type { Project } from "@/data/projects";

export function ProjectGallery({ project }: { project: Project }) {
  return (
    <div className="gallery-grid">
      {project.gallery.map((image) => (
        <figure className="gallery-image" key={image.src}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 700px) 100vw, 50vw"
          />
          <figcaption>{image.caption}</figcaption>
        </figure>
      ))}
      {!project.gallery.length && (
        <p className="gallery-note">
          More project media and implementation diagrams will be added as they
          become available.
        </p>
      )}
    </div>
  );
}
