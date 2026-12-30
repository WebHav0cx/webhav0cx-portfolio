import { getProject } from "@/data/projects";
import { validateProjectUrl } from "@/lib/project-url";
import { captureScreenshot } from "@/lib/project-preview-server";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const project = getProject((await params).slug);
  if (!project || !validateProjectUrl(project.deploymentUrl))
    return Response.json(
      { error: "Project preview not found" },
      { status: 404 },
    );
  const query = new URL(request.url).searchParams;
  if (
    [...query.keys()].some((key) => key !== "v") ||
    (query.has("v") && query.get("v") !== project.preview.revision)
  )
    return Response.json({ error: "Invalid preview request" }, { status: 400 });
  const image = await captureScreenshot(project);
  const cache = `public, max-age=3600, s-maxage=${project.preview.refreshSeconds}, stale-while-revalidate=86400`;
  if (!image)
    return new Response(null, {
      status: 307,
      headers: {
        Location: new URL(project.preview.fallbackImage, request.url).href,
        "Cache-Control": cache,
        "X-Preview-Source": "local-snapshot",
      },
    });
  return new Response(image.bytes, {
    headers: {
      "Content-Type": image.type,
      "Cache-Control": cache,
      "X-Content-Type-Options": "nosniff",
      "X-Preview-Source": "screenshotone",
    },
  });
}
