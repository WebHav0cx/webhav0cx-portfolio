import { expect, test } from "@playwright/test";
import { projects } from "../data/projects";

const embeddedPage =
  "<!doctype html><html><head><title>Embedded project</title></head><body><h1>Live application preview</h1></body></html>";

test("configured deployments have real snapshots and constrained image endpoints", async ({
  request,
}) => {
  for (const project of projects) {
    expect(new URL(project.deploymentUrl).protocol).toBe("https:");
    const redirect = await request.get(
      `${project.preview.imageUrl}?v=${project.preview.revision}`,
      { maxRedirects: 0 },
    );
    expect(redirect.status()).toBe(307);
    expect(new URL(redirect.headers().location).pathname).toBe(
      project.preview.fallbackImage,
    );
    const image = await request.get(project.preview.imageUrl);
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toContain("image/jpeg");
    expect((await image.body()).length).toBeGreaterThan(10000);
    expect((await request.get(project.preview.placeholderImage)).status()).toBe(
      200,
    );
    expect(
      (
        await request.get(`${project.preview.imageUrl}?url=http://127.0.0.1/`)
      ).status(),
    ).toBe(400);
    expect(
      (
        await request.get(
          `${project.preview.imageUrl}/status?url=https://other.example/`,
        )
      ).status(),
    ).toBe(400);
    expect(
      (await request.get(`${project.preview.imageUrl}?v=unknown`)).status(),
    ).toBe(400);
  }
  expect((await request.get("/api/project-preview/unknown")).status()).toBe(
    404,
  );
});

for (const project of projects) {
  test(`${project.name} supports user-loaded desktop and mobile live previews`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 390, height: 844 });
    let checks = 0;
    await page.route(
      `**/api/project-preview/${project.slug}/status`,
      (route) => {
        checks++;
        return route.fulfill({
          json: { available: true, embeddable: true, reason: "ready" },
        });
      },
    );
    await page.route(`${project.deploymentUrl}**`, (route) =>
      route.fulfill({ contentType: "text/html", body: embeddedPage }),
    );
    await page.goto(`/projects/${project.slug}`);
    const section = page.locator("#live-preview");
    await expect(section.locator("iframe")).toHaveCount(0);
    expect(checks).toBe(0);
    await expect(
      section.getByRole("link", {
        name: `Open ${project.name} application (opens in a new tab)`,
      }),
    ).toHaveAttribute("href", project.deploymentUrl);
    await section.getByRole("button", { name: "Explore live preview" }).click();
    const iframe = section.locator("iframe");
    await expect(iframe).toHaveAttribute(
      "title",
      `${project.name} live application — desktop preview`,
    );
    await expect(
      section
        .frameLocator("iframe")
        .getByRole("heading", { name: "Live application preview" }),
    ).toBeVisible();
    await expect(iframe).toHaveAttribute(
      "sandbox",
      "allow-scripts allow-same-origin allow-forms allow-popups",
    );
    await section.getByRole("button", { name: "Mobile", exact: true }).click();
    await expect(iframe).toHaveAttribute("width", "390");
    await expect(iframe).toHaveAttribute(
      "title",
      `${project.name} live application — mobile preview`,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await test.info().attach(`${project.slug}-mobile-embed`, {
      body: await section.screenshot(),
      contentType: "image/png",
    });
    await section.getByRole("button", { name: "Desktop", exact: true }).click();
    await expect(iframe).toHaveAttribute("width", "1280");
    await section.getByRole("button", { name: "Close live preview" }).click();
    await expect(iframe).toHaveCount(0);
    expect(checks).toBe(1);
  });
}

test("a restricted deployment never creates an iframe", async ({ page }) => {
  await page.route("**/api/project-preview/nexus/status", (route) =>
    route.fulfill({
      json: { available: true, embeddable: false, reason: "restricted" },
    }),
  );
  await page.goto("/projects/nexus");
  const section = page.locator("#live-preview");
  await section.getByRole("button", { name: "Explore live preview" }).click();
  await expect(section.getByRole("status")).toContainText(
    "does not allow an embedded preview",
  );
  await expect(section.locator("iframe")).toHaveCount(0);
  await expect(
    section.getByRole("link", { name: /Open Nexus application/ }),
  ).toBeVisible();
});

test("an unavailable live preview can be retried", async ({ page }) => {
  let attempts = 0;
  await page.route("**/api/project-preview/nexus/status", (route) => {
    attempts++;
    return route.fulfill({
      json:
        attempts === 1
          ? { available: false, embeddable: false }
          : { available: true, embeddable: true },
    });
  });
  await page.route(
    "https://nexus-school-mangement-system.vercel.app/**",
    (route) => route.fulfill({ contentType: "text/html", body: embeddedPage }),
  );
  await page.goto("/projects/nexus");
  const section = page.locator("#live-preview");
  await section.getByRole("button", { name: "Explore live preview" }).click();
  await expect(section.getByRole("status")).toContainText(
    "temporarily unavailable",
  );
  await section.getByRole("button", { name: "Try live preview again" }).click();
  await expect(
    section
      .frameLocator("iframe")
      .getByRole("heading", { name: "Live application preview" }),
  ).toBeVisible();
});

test("image failures fall back to honest placeholder imagery", async ({
  page,
}) => {
  await page.route("**/api/project-preview/nexus?*", (route) => route.abort());
  await page.route("**/images/previews/nexus.jpg", (route) => route.abort());
  await page.goto("/projects/nexus");
  const image = page
    .getByRole("img", { name: "Nexus preview unavailable" })
    .first();
  await expect(image).toBeVisible();
  await expect(image).toHaveAttribute(
    "src",
    "/images/previews/nexus-fallback.svg",
  );
});

test("client navigation resets the live preview before another project can embed", async ({
  page,
}) => {
  let medatlasChecks = 0;
  await page.route("**/api/project-preview/nexus/status", (route) =>
    route.fulfill({ json: { available: true, embeddable: true } }),
  );
  await page.route("**/api/project-preview/medatlas/status", (route) => {
    medatlasChecks++;
    return route.fulfill({ json: { available: true, embeddable: true } });
  });
  await page.route(
    "https://nexus-school-mangement-system.vercel.app/**",
    (route) => route.fulfill({ contentType: "text/html", body: embeddedPage }),
  );
  await page.goto("/projects/nexus");
  await page
    .locator("#live-preview")
    .getByRole("button", { name: "Explore live preview" })
    .click();
  await expect(
    page
      .locator("#live-preview")
      .getByRole("button", { name: "Close live preview" }),
  ).toBeVisible();
  await page.locator(".next-project a").click();
  await expect(page).toHaveURL(/projects\/medatlas$/);
  await expect(page.locator("#live-preview iframe")).toHaveCount(0);
  await expect(
    page
      .locator("#live-preview")
      .getByRole("button", { name: "Explore live preview" }),
  ).toBeVisible();
  expect(medatlasChecks).toBe(0);
});
