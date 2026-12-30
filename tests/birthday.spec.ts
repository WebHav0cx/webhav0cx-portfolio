import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("birthday balloons float and fall, pause, and dismiss without blocking navigation", async ({
  page,
}) => {
  await page.clock.install({ time: new Date("2027-01-03T10:00:00Z") });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/projects/nexus");
  const celebration = page.getByRole("region", {
    name: "Birthday celebration",
  });
  await expect(celebration).toContainText("Happy Birthday, WebHav0cx!");
  await expect(page.locator(".birthday-balloon--rise").first()).toHaveCSS(
    "animation-name",
    "birthday-rise",
  );
  await expect(page.locator(".birthday-balloon--fall").first()).toHaveCSS(
    "animation-name",
    "birthday-fall",
  );
  await expect(page.locator(".birthday-balloon").first()).toHaveCSS(
    "animation-iteration-count",
    "infinite",
  );
  const wishes = page.locator(".birthday-floating-message");
  await expect(wishes.first()).toHaveCSS(
    "animation-iteration-count",
    "infinite",
  );
  const messages = await wishes.allTextContents();
  expect(new Set(messages).size).toBe(messages.length);
  expect(
    await wishes
      .first()
      .evaluate((element) => parseFloat(getComputedStyle(element).width)),
  ).toBeGreaterThanOrEqual(260);
  await page.getByRole("button", { name: "Pause birthday balloons" }).click();
  await expect(page.locator(".birthday-balloon").first()).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await expect(wishes.first()).toHaveCSS("animation-play-state", "paused");
  await page.getByRole("button", { name: "Resume birthday balloons" }).click();
  await expect(page.locator(".birthday-balloon").first()).toHaveCSS(
    "animation-play-state",
    "running",
  );
  await page
    .getByRole("link", { name: "MedAtlas. Healthcare Technology Platform" })
    .click();
  await expect(page).toHaveURL(/projects\/medatlas$/);
  await expect(celebration).toBeVisible();
  await page
    .getByRole("button", { name: "Dismiss birthday celebration" })
    .click();
  await expect(celebration).toHaveCount(0);
  await expect(page.getByRole("contentinfo")).toContainText(
    "Designed with intention.",
  );
});

test("birthday message is accessible on mobile in both themes with reduced motion", async ({
  page,
}) => {
  await page.clock.install({ time: new Date("2030-01-03T10:00:00Z") });
  await page.setViewportSize({ width: 320, height: 700 });
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ reducedMotion: "reduce", colorScheme });
    await page.goto("/projects/medatlas");
    await expect(page.getByRole("status")).toHaveText(
      "Happy Birthday, WebHav0cx!",
    );
    await expect(page.locator(".birthday-balloons")).toBeHidden();
    await expect(
      page.getByRole("button", { name: "Pause birthday balloons" }),
    ).toBeHidden();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const results = await new AxeBuilder({ page })
      .include(".birthday-celebration")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  }
});

test("an open tab starts and stops the celebration at the annual date boundary", async ({
  page,
}) => {
  await page.clock.install({ time: new Date("2027-01-02T22:59:50Z") });
  await page.goto("/projects/nexus");
  const celebration = page.getByRole("region", {
    name: "Birthday celebration",
  });
  await expect(celebration).toHaveCount(0);
  await page.clock.fastForward(20_000);
  await expect(celebration).toBeVisible();
  await page.clock.setSystemTime(new Date("2027-01-03T23:00:00Z"));
  await page.clock.fastForward(15_000);
  await expect(celebration).toHaveCount(0);
});
