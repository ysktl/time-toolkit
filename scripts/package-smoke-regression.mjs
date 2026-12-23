import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const smoke = fileURLToPath(new URL("./package-smoke.mjs", import.meta.url));

test("an explicitly supplied missing archive must not fall back to npm pack", async () => {
  const dir = await mkdtemp(join(tmpdir(), "time-toolkit-missing-"));
  try {
    const result = spawnSync(process.execPath, [smoke], {
      encoding: "utf8",
      env: { ...process.env, PACKAGE_SMOKE_TARBALL: join(dir, "missing.tgz") },
    });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /ENOENT.*missing\.tgz/s);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("the smoke test rejects a supplied package without its TypeScript declarations", async () => {
  const dir = await mkdtemp(join(tmpdir(), "time-toolkit-broken-"));
  try {
    await writeFile(join(dir, "package.json"), JSON.stringify({
      name: "@ysktl/time-toolkit", version: "0.0.0", type: "module",
      exports: { ".": { types: "./missing.d.ts", default: "./index.js" } },
    }));
    await writeFile(join(dir, "index.js"), "export class TimeToolkit {}\n");
    const windows = process.platform === "win32";
    execFileSync(windows ? "npm.cmd" : "npm", ["pack", "--ignore-scripts"], {
      cwd: dir, shell: windows, stdio: "pipe",
    });
    const result = spawnSync(process.execPath, [smoke], {
      encoding: "utf8",
      env: {
        ...process.env,
        PACKAGE_SMOKE_TARBALL: join(dir, "ysktl-time-toolkit-0.0.0.tgz"),
      },
    });
    assert.notEqual(result.status, 0);
    // Installation must reach the declaration check, rather than fail elsewhere.
    assert.match(result.stdout, /error TS7016:.*@ysktl\/time-toolkit/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
