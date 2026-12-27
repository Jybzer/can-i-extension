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

for (const size of [16, 48, 128]) {
  const rel = manifest.icons[String(size)];
  assert.ok(rel, `Missing icon ${size}`);
  const dim = readPngSize(rel);
  assert.deepEqual(dim, { width: size, height: size }, `${rel} must be ${size}x${size}`);
}

const shotDim = readPngSize("store-assets/screenshot-1280x800.png");
assert.deepEqual(shotDim, { width: 1280, height: 800 }, "Store screenshot must be 1280x800");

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

console.log("✅ All Manifest V3, PNG icon dimensions, CSP safety & 4-niche affiliate routing checks passed!");
