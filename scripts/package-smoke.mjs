import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFile, mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRsbuild } from "@rsbuild/core";
import { chromium } from "playwright";

const repo = fileURLToPath(new URL("../", import.meta.url));
const require = createRequire(import.meta.url);
const consumer = await mkdtemp(join(tmpdir(), "time-toolkit-consumer-"));
const windows = process.platform === "win32";

function npm(args, cwd, env = process.env) {
  execFileSync(windows ? "npm.cmd" : "npm", args, {
    cwd,
    env,
    // Windows needs a shell for .cmd files. Arguments below are fixed or validated.
    shell: windows,
    stdio: "inherit",
  });
}

try {
  // In release CI, test the already-packed archive rather than rebuilding it.
  // Copy to a fixed, shell-safe name for the fresh consumer (including Windows).
  if (process.env.PACKAGE_SMOKE_TARBALL !== undefined) {
    await copyFile(process.env.PACKAGE_SMOKE_TARBALL, join(consumer, "package.tgz"));
  } else {
    // Local standalone smoke test: exercise prepack without publishing.
    npm(["pack", "--foreground-scripts"], repo, {
      ...process.env,
      npm_config_pack_destination: consumer,
    });
  }
  const tarballs = (await readdir(consumer)).filter((file) => file.endsWith(".tgz"));
  assert.equal(tarballs.length, 1, "npm pack must produce exactly one tarball");
  const [tarball] = tarballs;
  assert.match(tarball, /^[a-z0-9][a-z0-9._-]*\.tgz$/i);
  await writeFile(
    join(consumer, "package.json"),
    JSON.stringify({ name: "time-toolkit-consumer", private: true, type: "module" }),
  );
  npm(["install", "--ignore-scripts", "--no-audit", "--no-fund", `./${tarball}`], consumer);

  await writeFile(
    join(consumer, "index.ts"),
    `import "@ysktl/time-toolkit";
import type { TimeToolkit } from "@ysktl/time-toolkit";

const clock = document.createElement("time-toolkit");
clock.date = new Date(2025, 0, 2, 16);
const ready: TimeToolkit = clock;
document.body.append(ready);
`,
  );
  // No source aliases, no ambient declaration fallback, and no skipLibCheck.
  execFileSync(
    process.execPath,
    [
      require.resolve("typescript/bin/tsc"),
      "--noEmit", "--strict", "--module", "esnext",
      "--moduleResolution", "bundler", "--target", "es2022", "index.ts",
    ],
    { cwd: consumer, stdio: "inherit" },
  );

  const rsbuild = await createRsbuild({
    cwd: consumer,
    rsbuildConfig: {
      source: { entry: { index: "./index.ts" } },
      server: { host: "127.0.0.1", port: 0 },
    },
  });
  await rsbuild.build();
  const { port, server } = await rsbuild.preview();
  try {
    const browser = await chromium.launch({
      executablePath: process.env.PACKAGE_SMOKE_CHROMIUM_PATH,
    });
    try {
      const page = await browser.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.setDefaultTimeout(10_000);
      const response = await page.goto(`http://127.0.0.1:${port}/`, { timeout: 10_000 });
      assert.ok(response?.ok(), "The built consumer page must load");

      // Playwright locators pierce the open shadow roots, including the dial's.
      const clock = page.locator("time-toolkit");
      await clock.getByText("PM", { exact: true }).waitFor({ state: "visible" });
      await clock.getByText("04", { exact: true }).waitFor({ state: "visible" });
      await clock.getByText("2025-01-02", { exact: true }).waitFor({ state: "visible" });
      const dial = clock.getByRole("img", { name: "time table" });
      await dial.waitFor({ state: "visible" });
      assert.ok(
        await dial.evaluate((image) => image.complete && image.naturalWidth > 0),
        "The dial image must load from the installed package",
      );
      assert.deepEqual(errors, [], "The consumer must render without browser errors");
    } finally {
      await browser.close();
    }
  } finally {
    await server.close();
  }
  console.log("Packed npm package: consumer types and Chromium rendering passed.");
} finally {
  await rm(consumer, { recursive: true, force: true });
}
