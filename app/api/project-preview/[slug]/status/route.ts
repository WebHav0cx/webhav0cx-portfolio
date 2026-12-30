import { getProject } from "@/data/projects";
import { validateProjectUrl } from "@/lib/project-url";
import { checkDeployment } from "@/lib/project-preview-server";

export const runtime = "nodejs";
export const maxDuration = 40;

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
  if (new URL(request.url).search)
    return Response.json({ error: "Invalid preview request" }, { status: 400 });
  const status = await checkDeployment(project, new URL(request.url));
  return Response.json(status, {
    headers: {
      "Cache-Control":
        "public, max-age=0, s-maxage=300, stale-while-revalidate=60",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
