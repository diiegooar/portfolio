import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { name: "home", path: "/", status: 200, heading: "Diego Alvarez" },
  { name: "404", path: "/nope", status: 404, heading: "Page not found" },
];

for (const { name, path, status, heading } of pages) {
  test(`${name} page loads, fits the screen and is accessible`, async ({
    page,
  }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(status);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}
