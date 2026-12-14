// Captures docs/screenshots/*.png from the built Storybook. Run with `pnpm run screenshots`.
import { createReadStream, existsSync, mkdirSync, statSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join, normalize, resolve } from "node:path";
import { chromium } from "playwright";

const root = resolve("storybook-static");
const outDir = resolve("docs/screenshots");
const stories = ["day", "noon", "evening", "night"] as const;

const mimeTypes: Record<string, string> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

if (!existsSync(root)) {
  throw new Error("storybook-static not found. Run `pnpm run build-storybook` first.");
}

const server = createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname);
  let file = normalize(join(root, pathname));
  if (!file.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "Content-Type": mimeTypes[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
});

await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
const { port } = server.address() as AddressInfo;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 400, height: 300 },
    deviceScaleFactor: 2,
  });
  mkdirSync(outDir, { recursive: true });
  for (const story of stories) {
    await page.goto(
      `http://127.0.0.1:${port}/iframe.html?id=components-timetoolkit--${story}&viewMode=story`,
    );
    await page.locator("time-toolkit").waitFor({ state: "attached" });
    await page.waitForFunction(() =>
      [...document.querySelector("time-toolkit")!.shadowRoot!
        .querySelector("time-table")!.shadowRoot!.querySelectorAll("img")]
        .every((img) => img.complete),
    );
    // Let the dial's rotate transition finish.
    await page.waitForTimeout(500);
    const path = join(outDir, `${story}.png`);
    const clip = await page.locator("time-toolkit .time-toolkit").boundingBox();
    if (!clip) throw new Error(`time-toolkit has no layout box in story "${story}"`);
    await page.screenshot({ path, clip });
    console.log(`saved ${path}`);
  }
} finally {
  await browser.close();
  server.close();
}
