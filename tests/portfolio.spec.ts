import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { profile } from "../data/profile";

const routes = [
  "/",
  "/about",
  "/experience",
  "/projects",
  "/projects/nexus",
  "/projects/medatlas",
  "/research",
  "/research/pollution-prediction-ann-svm",
];

test("all public routes render with unique metadata and valid internal links", async ({
  page,
  request,
}) => {
  const titles = new Set<string>();
  const runtimeErrors: string[] = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const title = await page.title();
    expect(titles.has(title)).toBe(false);
    titles.add(title);
    expect(
      new URL(
        (await page.locator('link[rel="canonical"]').getAttribute("href"))!,
      ).pathname,
    ).toBe(route);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /opengraph-image/,
    );
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((elements) =>
        elements.map((element) => element.getAttribute("href")!),
      );
    for (const href of [...new Set(links)]) {
      expect(routes).toContain(href.split("#")[0] || "/");
      if (
        href.startsWith(`${route}#`) ||
        (route === "/" && href.startsWith("/#"))
      ) {
        expect(await page.locator(`[id="${href.split("#")[1]}"]`).count()).toBe(
          1,
        );
      }
    }
  }
  expect((await request.get("/projects/missing-project")).status()).toBe(404);
  expect((await request.get("/research/missing-research")).status()).toBe(404);
  expect((await request.get("/missing-page")).status()).toBe(404);
  expect(runtimeErrors).toEqual([]);
});

for (const colorScheme of ["light", "dark"] as const) {
  for (const width of [320, 390, 768, 1440]) {
    test(`responsive layout and accessibility: ${width}px / ${colorScheme}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      for (const route of [
        "/",
        "/projects/nexus",
        "/projects/medatlas",
        "/research/pollution-prediction-ann-svm",
      ]) {
        await page.goto(route);
        await page.evaluate(() => document.fonts.ready);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
          ),
        ).toBe(true);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        expect(
          results.violations,
          JSON.stringify(
            results.violations.map((v) => ({
              id: v.id,
              nodes: v.nodes.map((n) => n.target),
            })),
          ),
        ).toEqual([]);
      }
    });
  }
}

test("theme follows system preference and persists a selected theme", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page
    .getByRole("button", { name: "Toggle light and dark theme" })
    .click();
  await expect(page.locator("html")).toHaveClass(/light/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);
});

test("mobile menu supports keyboard focus, Escape and anchor navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByRole("button", { name: "Close navigation" }),
  ).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    dialog.getByRole("link", { name: "Contact", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Close navigation" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  await dialog.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/#projects$/);
  await trigger.click();
  await page.getByRole("button", { name: "Close navigation" }).click();
  await expect(dialog).not.toBeVisible();
  await trigger.click();
  await page.setViewportSize({ width: 1280, height: 844 });
  await expect(dialog).not.toBeVisible();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

for (const colorScheme of ["light", "dark"] as const) {
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 844, height: 390 },
  ]) {
    test(`mobile side drawer: ${viewport.width}px / ${colorScheme}`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto("/projects/nexus");
      const trigger = page.getByRole("button", { name: "Open navigation" });
      await trigger.click();
      const drawer = page.getByRole("dialog", { name: "Navigation menu" });
      await expect(drawer).toBeVisible();
      const bounds = (await drawer.boundingBox())!;
      expect(bounds.y).toBe(0);
      expect(bounds.height).toBe(viewport.height);
      expect(bounds.x + bounds.width).toBeCloseTo(viewport.width, 0);
      expect(bounds.x).toBeGreaterThanOrEqual(24);
      expect(
        await drawer.evaluate(
          (element) => element.scrollWidth <= element.clientWidth,
        ),
      ).toBe(true);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await expect(
        drawer.getByRole("link", { name: "Projects", exact: true }),
      ).toHaveAttribute("aria-current", "location");
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(results.violations).toEqual([]);
      await drawer
        .getByRole("link", { name: "Contact", exact: true })
        .scrollIntoViewIfNeeded();
      await expect(
        drawer.getByRole("link", { name: "Contact", exact: true }),
      ).toBeInViewport();
      await page.mouse.click(8, viewport.height / 2);
      await expect(drawer).not.toBeVisible();
      await expect(trigger).toBeFocused();
    });
  }
}

test("reduced motion disables the signature animation and navigation remains usable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-rocket")).toBeHidden();
  await expect(page.locator(".avatar-tether, .avatar-rig")).toHaveCount(0);
  await expect(page.locator(".hero h1")).toHaveCSS("opacity", "1");
  await expect(page.locator(".hero h1")).toHaveCSS("animation-name", "none");
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page).toHaveURL(/#projects$/);
});

for (const colorScheme of ["light", "dark"] as const) {
  for (const width of [390, 1440]) {
    test(`typographic hero with rocket turns and full circles at ${width}px / ${colorScheme}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.emulateMedia({ colorScheme, reducedMotion: "no-preference" });
      await page.goto("/");
      const heading = page.locator(".hero h1");
      const rocket = page.locator(".hero-rocket");
      await expect(heading).toBeVisible();
      await expect(heading).toHaveCSS("animation-name", "none");
      await expect(heading).toHaveCSS("transform", "none");
      await expect(
        page.locator(
          ".avatar-tether, .avatar-rig, .avatar-motion-toggle, .avatar-courier",
        ),
      ).toHaveCount(0);
      await expect(rocket).toHaveAttribute("data-flight", "flying");
      await expect(page.locator(".hero-copy")).toHaveCSS("transform", "none");
      const before = await heading.boundingBox();
      const positions = await rocket.evaluate((element) => {
        const animation = element.getAnimations()[0];
        animation.pause();
        const duration = Number(animation.effect!.getTiming().duration);
        const positions = Array.from({ length: 1001 }, (_, index) => {
          animation.currentTime = duration * index * 0.000999;
          const box = element.getBoundingClientRect();
          return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
        });
        animation.currentTime = duration * 0.6;
        return positions;
      });
      const startX = positions[0].x;
      const endX = positions.at(-1)!.x;
      expect((startX < 0 && endX > width) || (startX > width && endX < 0)).toBe(
        true,
      );
      expect(
        Math.max(...positions.map((point) => point.y)) -
          Math.min(...positions.map((point) => point.y)),
      ).toBeGreaterThan(40);
      const distances = positions
        .slice(1)
        .map((point, index) =>
          Math.hypot(
            point.x - positions[index].x,
            point.y - positions[index].y,
          ),
        );
      expect(Math.max(...distances) / Math.min(...distances)).toBeLessThan(1.5);
      const headings = positions
        .slice(1)
        .map((point, index) =>
          Math.atan2(
            point.y - positions[index].y,
            point.x - positions[index].x,
          ),
        );
      let rotation = 0;
      const rotations = [0];
      for (let index = 1; index < headings.length; index++) {
        const delta = headings[index] - headings[index - 1];
        rotation += Math.atan2(Math.sin(delta), Math.cos(delta));
        rotations.push(rotation);
      }
      expect(Math.max(...rotations) - Math.min(...rotations)).toBeGreaterThan(
        Math.PI * 1.9,
      );
      await page
        .getByRole("button", { name: "Pause rocket animation" })
        .click();
      await expect(rocket).toHaveCSS("animation-play-state", "paused");
      await page
        .getByRole("button", { name: "Resume rocket animation" })
        .click();
      await expect(rocket).toHaveCSS("animation-play-state", "running");
      await rocket.evaluate((element) => element.getAnimations()[0].pause());

      expect(await heading.boundingBox()).toEqual(before);
      expect(
        await heading.evaluate(
          (element) => element.getAnimations({ subtree: true }).length,
        ),
      ).toBe(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await test.info().attach("rocket-pass", {
        body: await page.locator(".hero").screenshot(),
        contentType: "image/png",
      });
      await rocket.evaluate((element) => element.getAnimations()[0].finish());
      await expect(rocket).toHaveAttribute("data-flight", "idle");
      await expect(rocket).toBeHidden();
      expect(await heading.boundingBox()).toEqual(before);
      await test.info().attach("hero-after-flight", {
        body: await page.locator(".hero").screenshot(),
        contentType: "image/png",
      });
      await page.locator("#projects").scrollIntoViewIfNeeded();
      await page.locator(".hero").scrollIntoViewIfNeeded();
      await expect(rocket).toHaveAttribute("data-flight", "idle");
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect(heading).toHaveCSS("animation-name", "none");
      await expect(heading).toHaveCSS("opacity", "1");
      await expect(rocket).toBeHidden();
    });
  }
}

test("SEO endpoints, social preview and structured data are available", async ({
  page,
  request,
}) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("/projects/nexus");
  expect(await sitemap.text()).toContain(
    "/research/pollution-prediction-ann-svm",
  );
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const image = await request.get("/opengraph-image");
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
  await page.goto("/");
  const data = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent())!,
  );
  expect(
    data["@graph"].map((item: { "@type": string }) => item["@type"]),
  ).toEqual(["Person", "WebSite"]);
  const person = data["@graph"][0];
  expect(person.name).toBe(profile.name);
  expect(person.alternateName).toBe(profile.alias);
  expect(person.knowsAbout).toEqual(
    expect.arrayContaining([
      "React",
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Frontend development",
      "Artificial Neural Networks (ANN)",
      "Support Vector Machines (SVM)",
    ]),
  );
  expect(person.knowsAbout).not.toEqual(expect.arrayContaining(["Docker"]));
  expect(await page.title()).toContain(profile.name);
  expect(await page.title()).toContain(profile.alias);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /React, Next\.js, TypeScript and Tailwind CSS/,
  );
  await expect(page.locator('a[href=""], a[href="#"]')).toHaveCount(0);
});

test("supplied contact details, CV link and copy-email work", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".hero img")).toHaveCount(0);
  const cv = page.getByRole("link", { name: "View CV (opens in a new tab)" });
  await expect(cv).toHaveAttribute("href", profile.cv);
  await expect(cv).toHaveAttribute("target", "_blank");
  await expect(cv).toHaveAttribute("rel", "noopener noreferrer");
  expect(await cv.getAttribute("download")).toBeNull();
  await expect(
    page.locator("#contact").getByRole("link", { name: profile.email }),
  ).toHaveAttribute("href", `mailto:${profile.email}`);
  const social = page
    .locator("#contact")
    .getByRole("link", { name: "X", exact: true });
  await expect(social).toHaveAttribute("href", profile.socials.x);
  await expect(social).toHaveAttribute("rel", "noopener noreferrer");
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toHaveText("Email copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    profile.email,
  );
  await test.info().attach("contact-mobile", {
    body: await page.locator("#contact").screenshot(),
    contentType: "image/png",
  });
});

test("a generated multi-turn flight exits and changes on refresh", async ({
  page,
}) => {
  test.setTimeout(45000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const rocket = page.locator(".hero-rocket");
  await expect(rocket).toHaveAttribute("data-flight", "flying");
  const firstRoute = await rocket.evaluate((element) =>
    (element as HTMLElement).style.getPropertyValue("--rocket-route"),
  );
  const firstVariant = await page.evaluate(() =>
    sessionStorage.getItem("portfolio:rocket-route"),
  );
  await expect(rocket).toHaveAttribute("data-flight", "idle", {
    timeout: 20000,
  });
  await expect(rocket).toBeHidden();
  await page.reload();
  await expect(page.locator(".hero h1")).toBeVisible();
  await expect(rocket).toHaveAttribute("data-flight", "flying");
  const nextRoute = await rocket.evaluate((element) =>
    (element as HTMLElement).style.getPropertyValue("--rocket-route"),
  );
  expect(nextRoute).not.toBe(firstRoute);
  expect(
    await page.evaluate(() => sessionStorage.getItem("portfolio:rocket-route")),
  ).not.toBe(firstVariant);
  await expect(rocket).toHaveAttribute("data-flight", "idle", {
    timeout: 20000,
  });
});

test("long rocket flights stop when reduced motion is enabled", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const rocket = page.locator(".hero-rocket");
  await expect(rocket).toHaveAttribute("data-flight", "flying");
  await page.getByRole("button", { name: "Pause rocket animation" }).click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(rocket).toHaveAttribute("data-flight", "idle");
  await expect(rocket).toBeHidden();
  await expect(
    page.getByRole("button", { name: /rocket animation/ }),
  ).toHaveCount(0);
  await expect(page.locator(".hero h1")).toBeVisible();
  await expect(page.locator(".hero h1")).toHaveCSS("animation-name", "none");
});

test("the introduction remains visible without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 1000 },
  });
  try {
    const page = await context.newPage();
    await page.goto(baseURL!);
    await expect(page.locator(".hero h1")).toBeVisible();
    await expect(page.locator(".hero-name")).toContainText(
      profile.name.toUpperCase(),
    );
    await expect(page.locator(".hero img")).toHaveCount(0);
    await expect(page.locator(".hero h1")).toHaveCSS("opacity", "1");
    await expect(page.locator(".hero-rocket")).toBeHidden();
  } finally {
    await context.close();
  }
});
