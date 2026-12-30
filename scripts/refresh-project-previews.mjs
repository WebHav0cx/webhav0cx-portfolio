import { chromium } from "@playwright/test";
import { mkdir, readFile, writeFile, rename, access } from "node:fs/promises";
import { resolve } from "node:path";
import { projects } from "../data/projects.ts";
import { validateProjectUrl } from "../lib/project-url.ts";

const output = resolve("public/images/previews");
await mkdir(output, { recursive: true });
const manifestPath = resolve(output, "manifest.json");
let manifest = {};
try {
  manifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch {
  /* First capture. */
}
const selected = process.argv
  .find((value) => value.startsWith("--project="))
  ?.split("=")[1];
if (selected && !projects.some((project) => project.slug === selected))
  throw new Error("Unknown project slug.");
const browser = await chromium.launch({
  executablePath:
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/google-chrome",
  headless: true,
});
try {
  for (const project of projects.filter(
    (item) => !selected || item.slug === selected,
  )) {
    const url = validateProjectUrl(project.deploymentUrl);
    if (!url) {
      console.error(`${project.slug}: invalid public HTTPS deployment URL`);
      continue;
    }
    const file = resolve("public", project.preview.fallbackImage.slice(1));
    const previous = manifest[project.slug];
    if (
      process.argv.includes("--if-stale") &&
      previous?.url === url.href &&
      previous?.revision === project.preview.revision &&
      Date.now() - Date.parse(previous.capturedAt) <
        project.preview.refreshSeconds * 1000
    ) {
      try {
        await access(file);
        console.log(`${project.slug}: snapshot is current`);
        continue;
      } catch {
        /* Recreate a missing image. */
      }
    }
    const context = await browser.newContext({
      viewport: { width: 1440, height: 960 },
      deviceScaleFactor: 1,
      colorScheme: "light",
      reducedMotion: "reduce",
    });
    try {
      const page = await context.newPage();
      const response = await page.goto(url.href, {
        waitUntil: "domcontentloaded",
        timeout: 35000,
      });
      if (!response?.ok() || new URL(page.url()).origin !== url.origin)
        throw new Error(
          "Deployment unavailable or redirected to another origin.",
        );
      await page.locator("body").waitFor({ state: "visible" });
      await page.evaluate(() =>
        Promise.race([
          document.fonts.ready,
          new Promise((done) => setTimeout(done, 6000)),
        ]),
      );
      await page
        .waitForLoadState("networkidle", { timeout: 8000 })
        .catch(() => {});
      await page.waitForTimeout(1200);
      const title = await page.title();
      const temporary = `${file}.tmp`;
      await page.screenshot({
        path: temporary,
        type: "jpeg",
        quality: 86,
        fullPage: false,
        animations: "disabled",
      });
      await rename(temporary, file);
      manifest[project.slug] = {
        url: url.href,
        revision: project.preview.revision,
        capturedAt: new Date().toISOString(),
        width: 1440,
        height: 960,
        title,
      };
      console.log(`${project.slug}: captured ${title}`);
    } catch (error) {
      console.error(
        `${project.slug}: ${error.message}; retaining the previous snapshot and fallback`,
      );
      if (process.argv.includes("--strict")) process.exitCode = 1;
    } finally {
      await context.close();
    }
  }
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
} finally {
  await browser.close();
}
