import { test, expect, go, main, CATALOG, navToggle, expectNoHorizontalScroll } from "./fixtures";
import { lookMessage, lookPhoto, looks, pieceInline } from "../src/lib/out-of-bounds";

// Out of Bounds (src/app/out-of-bounds, the looks in src/lib/out-of-bounds.ts): ten looks, each with its photo or the
// "still developing" frame, and an "I want it" link that sends the shop one plain WhatsApp message naming the piece.
test.describe("out of bounds", () => {
  test("the page renders every look, its frame and its WhatsApp message", async ({ prepared: page, errors }) => {
    await go(page, "/out-of-bounds");
    await expect(page).toHaveTitle("Out of Bounds — Lusted Sri Lanka");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Lingerie, in places it was never meant to be.");
    const items = main(page).locator(".oob-look");
    await expect(items).toHaveCount(looks.length);
    for (const [i, look] of looks.entries()) {
      const item = items.nth(i);
      await expect(item).toHaveAttribute("id", look.slug);
      await expect(item.getByRole("heading", { level: 2 })).toHaveText(look.title);
      await expect(item.getByText(look.caption)).toBeAttached();
      if (lookPhoto(look)) await expect(item.getByRole("img", { name: look.alt })).toBeAttached();
      else await expect(item.getByRole("img", { name: `Photo coming soon: ${look.title}` })).toBeAttached();
      const ask = item.getByRole("link", {
        name: `Ask for the ${pieceInline(look)} on WhatsApp`,
      });
      await expect(ask).toHaveAttribute("data-wa-source", "out-of-bounds");
      await expect(ask).toHaveAttribute("target", "_blank");
      const href = (await ask.getAttribute("href"))!;
      expect(href).toContain(`https://wa.me/${CATALOG.whatsapp}?text=`);
      expect(decodeURIComponent(href.split("text=")[1])).toBe(lookMessage(look));
    }
    await expect(main(page).getByRole("link", { name: "Suggest a place" })).toHaveAttribute("data-wa-source", "out-of-bounds");
    expect(errors).toEqual([]);
  });

  test("the footer and the phone menu link to it; the desktop bar doesn't", async ({ prepared: page }) => {
    await go(page, "/");
    await expect(page.locator("footer").getByRole("link", { name: "Out of Bounds", exact: true })).toHaveAttribute("href", "/out-of-bounds");
    const nav = page.getByRole("navigation", { name: "Main" });
    const link = nav.getByRole("link", { name: "Out of Bounds", exact: true });
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(link).toBeHidden();
    await page.setViewportSize({ width: 390, height: 844 });
    await navToggle(page).click();
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "/out-of-bounds");
  });

  test("a phone: one column, nothing wider than the screen", async ({ prepared: page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await go(page, "/out-of-bounds");
    await expectNoHorizontalScroll(page);
    const [frame, copy] = await Promise.all([
      main(page).locator(".oob-look").nth(1).locator(".oob-frame").boundingBox(),
      main(page).locator(".oob-look").nth(1).locator(".oob-copy").boundingBox(),
    ]);
    expect(copy!.y, "the words sit under the photo on a phone, even on the looks that swap sides").toBeGreaterThan(frame!.y + frame!.height - 1);
  });
});
