import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const distDir = path.join(root, "dist");
fs.mkdirSync(distDir, { recursive: true });

const baseManifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));

// Build Mozilla Firefox Add-ons (AMO) MV3 package v1.0.2
// Mandatory since Nov 3, 2025: browser_specific_settings.gecko.id + data_collection_permissions
const firefoxVersion = "1.0.2";
const firefoxZipName = `can-i-extension-firefox-v${firefoxVersion}.zip`;
const firefoxZipPath = path.join(distDir, firefoxZipName);

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "cani-firefox-ext-"));
try {
  for (const relDir of ["icons", "popup", "content"]) {
    fs.cpSync(path.join(root, relDir), path.join(tmpRoot, relDir), { recursive: true });
  }

  const firefoxManifest = {
    ...baseManifest,
    version: firefoxVersion,
    browser_specific_settings: {
      gecko: {
        id: "cani-assistant@jybzer.workers.dev",
        strict_min_version: "140.0",
        data_collection_permissions: {
          required: ["none"],
        },
      },
      gecko_android: {
        strict_min_version: "142.0",
      },
    },
  };

  fs.writeFileSync(
    path.join(tmpRoot, "manifest.json"),
    `${JSON.stringify(firefoxManifest, null, 2)}\n`,
    "utf8"
  );

  if (fs.existsSync(firefoxZipPath)) {
    fs.unlinkSync(firefoxZipPath);
  }

  execFileSync("zip", ["-r", "-q", firefoxZipPath, "manifest.json", "icons", "popup", "content"], {
    cwd: tmpRoot,
  });

  console.log(`✅ Built Firefox AMO MV3 package: dist/${firefoxZipName}`);
} finally {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
}
