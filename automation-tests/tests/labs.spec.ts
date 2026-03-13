
import { test, expect } from "@playwright/test";
import { roles } from "../data/roles";
import { combinations } from "../data/combinations";
import { login } from "../utils/login";

const pages = [
  "/labs/my",
  "/labs/available",
  "/labs/organization"
];

roles.forEach(role => {

  pages.forEach(labPage => {

    combinations.forEach(combo => {

      test(`${role.name} ${labPage} search:${combo.search} filter:${combo.filter} tag:${combo.tag}`, async ({ page }) => {

        await login(page, role);

        await page.goto(`https://yourapp.com${labPage}`);

        if (combo.search)
          await page.fill("#search", "AI");

        if (combo.filter)
          await page.click("#difficulty-filter");

        if (combo.tag === "single")
          await page.click(".tag1");

        if (combo.tag === "multiple") {
          await page.click(".tag1");
          await page.click(".tag2");
        }

        await expect(page.locator(".card")).toBeVisible();

      });

    });

  });

});
