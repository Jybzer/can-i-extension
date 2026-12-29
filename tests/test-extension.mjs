import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = process.cwd();

const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
assert.equal(manifest.manifest_version, 3, "Must be Manifest V3");
assert.ok(manifest.name.length <= 45, `Manifest name too long: ${manifest.name.length} > 45`);
assert.ok(
  manifest.description.length <= 132,
  `Manifest description too long: ${manifest.description.length} > 132`
);
assert.deepEqual(manifest.permissions, ["storage"], "Only storage permission should be requested");

// Check PNG dimensions from IHDR header (bytes 16..24)
function readPngSize(relPath) {
  const buf = fs.readFileSync(path.join(root, relPath));
  assert.equal(buf.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `${relPath} is not a valid PNG`);
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
}

for (const size of [16, 32, 48, 128]) {
  const rel = manifest.icons[String(size)];
  assert.ok(rel, `Missing icon ${size}`);
  const dim = readPngSize(rel);
  assert.deepEqual(dim, { width: size, height: size }, `${rel} must be ${size}x${size}`);
}

assert.deepEqual(
  readPngSize("store-assets/edge-logo-300x300.png"),
  { width: 300, height: 300 },
  "Edge Store logo must be 300x300"
);
assert.deepEqual(
  readPngSize("store-assets/screenshot-1-amazon-1280x800.png"),
  { width: 1280, height: 800 },
  "Store screenshot 1 must be 1280x800"
);
assert.deepEqual(
  readPngSize("store-assets/screenshot-2-popup-1280x800.png"),
  { width: 1280, height: 800 },
  "Store screenshot 2 must be 1280x800"
);
assert.deepEqual(
  readPngSize("store-assets/promo-tile-440x280.png"),
  { width: 440, height: 280 },
  "Promo tile must be 440x280"
);

// Verify MV3 CSP safety (zero inline scripts/handlers, zero eval/innerHTML)
const popupHtml = fs.readFileSync(path.join(root, "popup/popup.html"), "utf8");
assert.ok(!/on(?:click|change|load|submit)\s*=/i.test(popupHtml), "No inline event handlers allowed");
const contentJs = fs.readFileSync(path.join(root, "content/amazon-assistant.js"), "utf8");
assert.ok(!/\beval\s*\(/.test(contentJs), "No eval allowed");
assert.ok(!/\.innerHTML\s*=/.test(contentJs), "No innerHTML assignment allowed");

// Test hardware detection & affiliate tag routing
const { isAmazonProductPage, detectProductInsight } = require(
  path.join(root, "content/amazon-assistant.js")
);

assert.equal(isAmazonProductPage("/Beelink-Mini-S12-Pro/dp/B0B2J7W6X9/ref=sr_1_1"), true);
assert.equal(isAmazonProductPage("/gp/cart/view.html"), false);

const nasFr = detectProductInsight("Synology DiskStation DS224+ Serveur NAS 2 Baies", true);
assert.ok(nasFr && nasFr.accessoryHref.includes("amazon.fr") && nasFr.accessoryHref.includes("tag=jybze-21"));

const miniUs = detectProductInsight("Beelink Mini S12 Pro Intel N100 16GB DDR4 500GB SSD", false);
assert.ok(miniUs && miniUs.accessoryHref.includes("amazon.com") && miniUs.accessoryHref.includes("tag=jybze-20"));

const gpuFr = detectProductInsight("MSI GeForce RTX 4090 Gaming X Trio 24 Go GDDR6X", true);
assert.ok(gpuFr && gpuFr.packHref === "https://buy.stripe.com/6oUbJ38UP7SYacaeGh8Vi00");

const spoolFr = detectProductInsight("eSUN Filament PLA+ 1.75mm Carbone CF 1kg Imprimante 3D Bambu Lab", true);
assert.ok(spoolFr && spoolFr.packHref === "https://buy.stripe.com/fZucMZgqi2ltbi85Ja3wQ00");

assert.equal(detectProductInsight("Machine à café expresso broyeur grain", true), null);

// Verify Firefox AMO MV3 package if built
const ffZip = path.join(root, "dist/can-i-extension-firefox-v1.0.2.zip");
if (fs.existsSync(ffZip)) {
  const { execFileSync } = require("node:child_process");
  const listing = execFileSync("unzip", ["-Z1", ffZip], { encoding: "utf8" }).trim().split("\n");
  assert.ok(listing.includes("manifest.json"), "Firefox ZIP must include manifest.json at root");
  assert.ok(!listing.some((entry) => entry.startsWith("store-assets") || entry.startsWith("tests") || entry.startsWith(".git")), "Firefox ZIP must not include dev or store-assets files");
  const ffManifestRaw = execFileSync("unzip", ["-p", ffZip, "manifest.json"], { encoding: "utf8" });
  const ffManifest = JSON.parse(ffManifestRaw);
  assert.equal(ffManifest.version, "1.0.2");
  assert.equal(ffManifest.browser_specific_settings?.gecko?.id, "cani-assistant@jybzer.workers.dev");
  assert.equal(ffManifest.browser_specific_settings?.gecko?.strict_min_version, "140.0");
  assert.deepEqual(ffManifest.browser_specific_settings?.gecko?.data_collection_permissions, { required: ["none"] });
}

console.log("✅ All Manifest V3, Firefox AMO v1.0.2 ZIP, PNG icon dimensions, CSP safety & 4-niche affiliate routing checks passed!");
