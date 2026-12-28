import { chromium } from "@playwright/test";
import { serve } from "../preview.mjs";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { once } from "node:events";
const server = serve(0);
await once(server, "listening");
const base = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const links = new Set(),
  errors = [];
await mkdir("docs/screens", { recursive: true });
try {
  for (const width of [1440, 390, 320, 768, 1024]) {
    const p = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(6500);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400 && !r.url().includes("ausente"))
        errors.push(r.url());
    });
    async function check(name) {
      await p.waitForLoadState("networkidle");
      await p.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images).map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
        );
      });
      assert.equal(await p.locator("h1").count(), 1);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        name + " overflow " + width,
      );
      assert(await p.locator("meta[name=description]").getAttribute("content"));
      for (const url of await p
        .locator("a[href^=http]")
        .evaluateAll((els) => els.map((e) => e.href)))
        links.add(url);
      if (width === 1440 || width === 390) {
        await p.evaluate(() => window.scrollTo(0, 0));
        await p.screenshot({
          path: "docs/screens/" + name + width + ".jpg",
          quality: 90,
          fullPage: true,
        });
        await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
        const issues = await p.evaluate(async () =>
          (
            await window.axe.run({
              runOnly: {
                type: "tag",
                values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
              },
            })
          ).violations.map((i) => [i.id, i.nodes.map((n) => n.target)]),
        );
        if (issues.length) errors.push([width, name, issues]);
      }
      console.log(width, name, await p.title());
    }
    await p.goto(base);
    await check("inicio");
    await p.keyboard.press("Tab");
    await p.keyboard.press("Enter");
    await p.waitForURL("**/#contenido");
    await p.locator(".down").click();
    for (const slug of ["brisa", "overlayed", "nucleo", "systech"]) {
      await p.locator('.project[href*="' + slug + '"]').click();
      await p.waitForURL("**/proyectos/" + slug + "/");
      await check(slug);
      if (slug === "brisa") {
        await p.locator("video").evaluate((v) => v.play());
        await p.waitForFunction(
          () => document.querySelector("video").currentTime > 0.15,
        );
      }
      if (slug === "nucleo") {
        const sample = p.locator(".lab>div").first();
        assert((await sample.boundingBox()).width > 180);
        assert.equal(
          await sample.evaluate((el) => getComputedStyle(el).backgroundColor),
          "rgb(64, 128, 192)",
        );
        assert.match(await p.locator("output").innerText(), /210°/);
        for (const input of await p.locator("input").all())
          await input.press("Home");
        assert.equal(
          await sample.evaluate((el) => getComputedStyle(el).backgroundColor),
          "rgb(0, 0, 0)",
        );
        assert.match(await p.locator("output").innerText(), /0° \/ 0% \/ 0%/);
      }
      if (slug === "systech") {
        await p.locator(".next").click();
        await p.waitForURL("**/proyectos/brisa/");
        await p.reload();
      }
      await p.locator(".back").click();
      await p.waitForURL("**/#proyectos");
    }
    await p.locator('nav a[href*="perfil"]').click();
    await p.waitForURL("**/#perfil");
    await p.locator(".contact").click();
    await p.waitForURL("**/#contacto");
    await p.locator(".foot a").click();
    assert.equal((await p.goto(base + "/ausente/")).status(), 404);
    await p.close();
  }
  console.log("Chromium", browser.version(), JSON.stringify(errors));
  await writeFile("docs/links.txt", [...links].join("\n"));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.close();
}
