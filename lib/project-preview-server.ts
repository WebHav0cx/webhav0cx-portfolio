import "server-only";
import type { Project } from "@/data/projects";
import { validateProjectUrl } from "@/lib/project-url";
import { permitsEmbedding } from "@/lib/preview-policy";

/** Redirects are limited to the configured origin; this is never an arbitrary URL proxy. */
export async function checkDeployment(project: Project, parent: URL) {
  const initial = validateProjectUrl(project.deploymentUrl);
  if (!initial)
    return { available: false, embeddable: false, reason: "unavailable" };
  let current = initial;
  try {
    for (let count = 0; count < 4; count++) {
      const response = await fetch(current, {
        redirect: "manual",
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(8000),
      });
      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location");
        if (!location) break;
        const redirected = validateProjectUrl(new URL(location, current).href);
        if (!redirected || redirected.origin !== initial.origin) break;
        current = redirected;
        continue;
      }
      if (!response.ok) break;
      const embeddable =
        project.preview.embed &&
        permitsEmbedding(response.headers, current, parent);
      return {
        available: true,
        embeddable,
        reason: embeddable ? "ready" : "restricted",
      };
    }
  } catch {
    /* The static screenshot remains usable when a deployment is offline. */
  }
  return { available: false, embeddable: false, reason: "unavailable" };
}

export async function captureScreenshot(
  project: Project,
): Promise<{ bytes: ArrayBuffer; type: string } | null> {
  const key = process.env.SCREENSHOTONE_ACCESS_KEY;
  const url = validateProjectUrl(project.deploymentUrl);
  if (!key || !url) return null;
  try {
    // A fixed endpoint and configured project URL only. Credentials never enter an image URL.
    const response = await fetch("https://api.screenshotone.com/take", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Access-Key": key },
      body: JSON.stringify({
        url: url.href,
        format: "webp",
        viewport_width: 1440,
        viewport_height: 960,
        image_quality: 86,
        full_page: false,
        block_trackers: true,
        reduced_motion: true,
        cache: true,
        cache_ttl: project.preview.refreshSeconds,
        cache_key: `portfolio-${project.slug}-${project.preview.revision}`,
        delay: 2,
        timeout: 20,
      }),
      cache: "force-cache",
      next: { revalidate: project.preview.refreshSeconds },
      signal: AbortSignal.timeout(25000),
    });
    const type = response.headers.get("content-type")?.split(";")[0] || "";
    if (
      !response.ok ||
      !["image/webp", "image/png", "image/jpeg"].includes(type)
    )
      return null;
    if (Number(response.headers.get("content-length")) > 8_000_000) return null;
    const bytes = await response.arrayBuffer();
    if (!bytes.byteLength || bytes.byteLength > 8_000_000) return null;
    return { bytes, type };
  } catch {
    return null;
  }
}
