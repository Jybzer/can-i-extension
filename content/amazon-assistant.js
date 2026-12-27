/**
 * Can I ? — Amazon Product Compatibility & Missing-Accessory Assistant (Manifest V3)
 * - 100% local matching in isolated world + Shadow DOM (zero page style collision).
 * - Zero external network requests, zero tracking, zero innerHTML/eval.
 * - Batches DOM insertion inside requestAnimationFrame.
 */

const TAG_FR = "jybze-21";
const TAG_US = "jybze-20";

const SITES = {
  selfHost: "https://can-i-self-host.jybzer.workers.dev",
  llm: "https://can-i-run-llm.jybzer.workers.dev",
  print3d: "https://can-i-3d-print.jybzer.workers.dev",
  switchEu: "https://switch-to-eu.jybzer.workers.dev",
};

function isAmazonProductPage(pathname) {
  return /\/(?:dp|gp\/product|gp\/aw\/d)\/[A-Z0-9]{10}/i.test(pathname);
}

function buildTaggedAmazonSearch(isFr, query) {
  const host = isFr ? "www.amazon.fr" : "www.amazon.com";
  const tag = isFr ? TAG_FR : TAG_US;
  const url = new URL(`https://${host}/s`);
  url.searchParams.set("k", query);
  url.searchParams.set("tag", tag);
  return url.toString();
}

function detectProductInsight(rawTitle, isFr) {
  const t = rawTitle.toLowerCase();

  // 1. NAS Enclosures (Synology, UGREEN NASync, TerraMaster, QNAP)
  if (/\b(?:synology|diskstation|ds224|ds423|ds923|nasync|dxp2800|dxp4800|terramaster|qnap)\b/.test(t)) {
    return {
      badge: isFr ? "CLOUD MAISON · DIAGNOSTIC NAS" : "HOME CLOUD · NAS CHECK",
      verdict: isFr
        ? "✔ Excellent pour remplacer Google Photos & Drive chez vous (~25 €/an d'élec)."
        : "✔ Great to replace Google Photos & Drive at home (~€25/yr power).",
      tip: isFr
        ? "Pensez aux 2 disques spécial NAS 24h/24 (WD Red Plus / IronWolf) et à une barrette RAM si le modèle n'a que 2 Go."
        : "Pair with 2× CMR 24/7 NAS drives (WD Red Plus / IronWolf) + extra DDR4 RAM if stock is 2GB.",
      accessoryLabel: isFr
        ? "Voir les disques NAS 24h/24 compatibles →"
        : "Check compatible 24/7 CMR NAS drives →",
      accessoryHref: buildTaggedAmazonSearch(
        isFr,
        isFr ? "disque dur NAS WD Red Plus IronWolf 8To" : "WD Red Plus IronWolf 8TB CMR NAS HDD"
      ),
      secondAccessoryLabel: isFr ? "Onduleur anti-coupure NAS →" : "UPS battery backup for NAS →",
      secondAccessoryHref: buildTaggedAmazonSearch(
        isFr,
        isFr ? "onduleur Eaton APC 700VA NAS" : "APC Back-UPS Eaton 700VA NAS"
      ),
      packLabel: isFr
        ? "Dossier Multi-Applis .ZIP prêt à lancer (9,90 €) →"
        : "Ready-to-Run Multi-App .ZIP Folder (€9.90) →",
      packHref: `${SITES.selfHost}/#builder`,
      simLabel: isFr ? "Calculer mes économies Cloud sur 3 ans" : "Calculate 3-year Cloud savings",
      simHref: `${SITES.selfHost}/`,
      accent: "#0284c7",
    };
  }

  // 2. Quiet Mini-PCs & Raspberry Pi (Intel N100, N150, N97, Beelink, GMKtec, Minisforum, Asus NUC, Raspberry Pi 5)
  if (/\b(?:n100|n150|n95|n97|beelink|gmktec|nucbox|minisforum|geekom|asus nuc|raspberry pi 5|zimaboard)\b/.test(t)) {
    return {
      badge: isFr ? "CLOUD MAISON · MINI-PC SILENCIEUX" : "HOME CLOUD · QUIET MINI-PC",
      verdict: isFr
        ? "✔ Idéal 24h/24 (~16 à 24 €/an d'élec) pour Photos (Immich), Films 4K (Jellyfin) & Mots de passe."
        : "✔ Ideal 24/7 (~€18/yr power) for Photos (Immich), 4K Movies (Jellyfin) & Passwords.",
      tip: isFr
        ? "Astuce : ajoutez un SSD M.2 2 To fiable pour stocker vos photos/films et un petit onduleur contre les coupures."
        : "Tip: pair a reliable 2TB M.2 NVMe SSD for family photos/movies and a small UPS surge guard.",
      accessoryLabel: isFr ? "Voir les SSD M.2 2 To compatibles →" : "Check compatible 2TB NVMe SSDs →",
      accessoryHref: buildTaggedAmazonSearch(
        isFr,
        isFr ? "SSD NVMe M.2 2To Samsung Crucial" : "2TB M.2 NVMe SSD Samsung Crucial"
      ),
      secondAccessoryLabel: isFr ? "Onduleur protection coupure →" : "UPS power-outage guard →",
      secondAccessoryHref: buildTaggedAmazonSearch(
        isFr,
        isFr ? "onduleur Eaton 3S 700VA" : "Eaton 3S APC 700VA UPS"
      ),
      packLabel: isFr
        ? "Obtenir le Dossier .ZIP Multi-Applis prêt à lancer (9,90 €) →"
        : "Get Ready-to-Run Multi-App .ZIP Pack (€9.90) →",
      packHref: `${SITES.selfHost}/#builder`,
      simLabel: isFr ? "Tester les 39 applis gratuites sur ce boîtier" : "Test 39 free apps on this Mini-PC",
      simHref: `${SITES.selfHost}/`,
      accent: "#c85a17",
    };
  }

  // 3. GPUs & Apple Silicon Macs for Private Offline AI
  if (/\b(?:geforce|rtx\s*[345]0[56789]0|radeon\s*rx\s*[79][0-9]{3}|mac\s*mini\s*m[234]|mac\s*studio\s*m[234]|macbook\s*pro\s*m[234])\b/.test(t)) {
    const hasHighVram = /\b(?:4090|5090|3090|7900\s*xtx|4080|5080|24\s*go|24\s*gb|32\s*go|32\s*gb|48\s*go|64\s*go)\b/.test(t);
    return {
      badge: isFr ? "IA PRIVÉE HORS-LIGNE · TEST VRAM" : "PRIVATE LOCAL AI · VRAM CHECK",
      verdict: hasHighVram
        ? isFr
          ? "✔ Haute capacité mémoire : fait tourner Llama 3.3, DeepSeek R1 & Qwen 32B+ à haute vitesse en 100 % privé."
          : "✔ High VRAM capacity: runs Llama 3.3, DeepSeek R1 & Qwen 32B+ smoothly 100% offline."
        : isFr
          ? "✔ Compatible avec les modèles IA privés 7B–14B rapides (DeepSeek, Llama, Mistral, Qwen en Q4)."
          : "✔ Runs fast 7B–14B private offline AI models (DeepSeek, Llama, Mistral, Qwen Q4).",
      tip: isFr
        ? "Un SSD NVMe rapide (7 000 Mo/s) réduit le chargement des modèles IA de 25 secondes à 2 secondes."
        : "A fast PCIe 4.0 NVMe SSD cuts local AI model loading times from 25s down to 2s.",
      accessoryLabel: isFr ? "SSD NVMe PCIe 4.0 rapide pour IA →" : "Fast PCIe 4.0 SSD for AI models →",
      accessoryHref: buildTaggedAmazonSearch(
        isFr,
        isFr ? "SSD NVMe PCIe 4.0 2To Samsung 990 Pro" : "Samsung 990 Pro 2TB PCIe 4.0 NVMe SSD"
      ),
      secondAccessoryLabel: isFr ? "Alimentation ATX 3.1 certifiée →" : "ATX 3.1 PCIe 5.0 PSU →",
      secondAccessoryHref: buildTaggedAmazonSearch(
        isFr,
        isFr ? "alimentation ATX 3.1 850W 1000W Gold" : "ATX 3.1 850W 1000W 80 Plus Gold PSU"
      ),
      packLabel: isFr
        ? "Pack Installation IA Privée 1-Clic Windows/Mac (14,90 €) →"
        : "1-Click Private AI Starter Pack Win/Mac (€14.90) →",
      packHref: "https://buy.stripe.com/6oUbJ38UP7SYacaeGh8Vi00",
      simLabel: isFr ? "Vérifier la vitesse exacte sur 60 modèles IA" : "Check exact tok/s across 60 LLMs",
      simHref: `${SITES.llm}/`,
      accent: "#00b894",
    };
  }

  // 4. 3D Printers & 1.75mm Filament Spools
  if (/\b(?:1\.75\s*mm|filament\s*(?:pla|petg|tpu|abs|asa|nylon|pa6|pa12)|bambu\s*lab|creality\s*k1|ender-3|anycubic\s*kobra|elegoo\s*neptune|prusa|orcaslicer)\b/.test(t)) {
    const isAbrasiveOrWet = /\b(?:cf|carbone|carbon|glow|bois|wood|pa6|pa12|nylon|tpu|petg|asa|pc)\b/.test(t);
    return {
      badge: isFr ? "ATELIER 3D · COMPATIBILITÉ & AMS" : "3D WORKSHOP · SPOOL & AMS CHECK",
      verdict: isAbrasiveOrWet
        ? isFr
          ? "⚠ Matériau technique/sensible : séchage bobine recommandé + attention à l'usure de buse ou au blocage AMS."
          : "⚠ Technical/hygroscopic material: pre-drying recommended + check hardened nozzle & AMS rules."
        : isFr
          ? "✔ Impression facile — vérifiez les températures buse/plateau et les bagues si bobine carton dans un AMS."
          : "✔ Easy printing — check nozzle/bed temps and cardboard rim rings inside enclosed AMS units.",
      tip: isFr
        ? "Un sécheur de bobine 55–70 °C élimine 90 % des fils d'ange (stringing) et ratés d'adhérence."
        : "A 55–70°C filament dryer eliminates 90% of stringing, popping, and first-layer failures.",
      accessoryLabel: isFr ? "Sécheur de filament actif 55-70°C →" : "Active Filament Dryer Box →",
      accessoryHref: buildTaggedAmazonSearch(
        isFr,
        isFr ? "secheur filament 3D Sunlu Creality Space Pi" : "Creality Space Pi Sunlu Filament Dryer"
      ),
      secondAccessoryLabel: isFr ? "Buse acier trempé anti-usure →" : "Hardened steel 0.4mm nozzle →",
      secondAccessoryHref: buildTaggedAmazonSearch(
        isFr,
        isFr ? "buse acier trempe 0.4mm imprimante 3D" : "hardened steel 0.4mm nozzle 3D printer"
      ),
      packLabel: isFr
        ? "35 Profils .JSON Bambu / OrcaSlicer Zéro Échec (14,90 €) →"
        : "35 Calibrated Bambu / OrcaSlicer .JSON Presets (€14.90) →",
      packHref: "https://buy.stripe.com/fZucMZgqi2ltbi85Ja3wQ00",
      simLabel: isFr ? "Tester cette bobine sur 34 imprimantes 3D" : "Test this spool across 34 3D printers",
      simHref: `${SITES.print3d}/`,
      accent: "#ff5500",
    };
  }

  return null;
}

function mountInsightWidget(insight) {
  if (document.getElementById("can-i-ext-host")) return;

  const anchorTarget =
    document.getElementById("apex_desktop") ||
    document.getElementById("UnifiedPrice_feature_div") ||
    document.getElementById("title_feature_div") ||
    document.getElementById("centerCol");

  if (!anchorTarget || !anchorTarget.parentNode) return;

  requestAnimationFrame(() => {
    if (document.getElementById("can-i-ext-host")) return;

    const host = document.createElement("div");
    host.id = "can-i-ext-host";
    host.style.margin = "12px 0";

    const shadow = host.attachShadow({ mode: "open" });

    const style = document.createElement("style");
    style.textContent = `
      :host { all: initial; display: block; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }
      .card {
        border: 1.5px solid #cbd5e1;
        border-left: 4px solid ${insight.accent};
        border-radius: 10px;
        background: #f8fafc;
        color: #0f172a;
        padding: 12px 14px;
        box-shadow: 0 2px 8px rgba(15, 37, 69, 0.06);
      }
      .top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
      .badge {
        font-size: 10px; font-weight: 800; letter-spacing: 0.05em;
        padding: 2px 7px; border-radius: 4px; color: #fff; background: ${insight.accent};
      }
      .close {
        border: none; background: transparent; color: #64748b; cursor: pointer;
        font-size: 14px; font-weight: 700; padding: 2px 6px;
      }
      .verdict { font-size: 13px; font-weight: 700; color: #0b2545; margin: 0 0 4px 0; line-height: 1.35; }
      .tip { font-size: 12px; color: #334155; margin: 0 0 10px 0; line-height: 1.4; }
      .actions { display: flex; flex-wrap: wrap; gap: 7px; }
      .btn {
        text-decoration: none; font-size: 11.5px; font-weight: 700;
        padding: 6px 10px; border-radius: 6px; display: inline-flex; align-items: center;
      }
      .btn-primary { background: ${insight.accent}; color: #ffffff; }
      .btn-ghost { background: #ffffff; color: #0b2545; border: 1px solid #cbd5e1; }
      .btn:hover { opacity: 0.92; }
      .foot { margin-top: 8px; font-size: 11px; }
      .foot a { color: #0284c7; text-decoration: none; font-weight: 600; }
      .foot a:hover { text-decoration: underline; }
    `;

    const card = document.createElement("section");
    card.className = "card";

    const top = document.createElement("div");
    top.className = "top";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = insight.badge;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "close";
    closeBtn.title = "Masquer";
    closeBtn.textContent = "✕";
    closeBtn.addEventListener("click", () => host.remove());

    top.append(badge, closeBtn);

    const verdict = document.createElement("p");
    verdict.className = "verdict";
    verdict.textContent = insight.verdict;

    const tip = document.createElement("p");
    tip.className = "tip";
    tip.textContent = insight.tip;

    const actions = document.createElement("div");
    actions.className = "actions";

    const acc1 = document.createElement("a");
    acc1.className = "btn btn-ghost";
    acc1.href = insight.accessoryHref;
    acc1.target = "_blank";
    acc1.rel = "sponsored noopener noreferrer";
    acc1.textContent = insight.accessoryLabel;

    const acc2 = document.createElement("a");
    acc2.className = "btn btn-ghost";
    acc2.href = insight.secondAccessoryHref;
    acc2.target = "_blank";
    acc2.rel = "sponsored noopener noreferrer";
    acc2.textContent = insight.secondAccessoryLabel;

    const pack = document.createElement("a");
    pack.className = "btn btn-primary";
    pack.href = insight.packHref;
    pack.target = "_blank";
    pack.rel = "noopener noreferrer";
    pack.textContent = insight.packLabel;

    actions.append(acc1, acc2, pack);

    const foot = document.createElement("div");
    foot.className = "foot";
    const simLink = document.createElement("a");
    simLink.href = insight.simHref;
    simLink.target = "_blank";
    simLink.rel = "noopener noreferrer";
    simLink.textContent = `↗ ${insight.simLabel}`;
    foot.append(simLink);

    card.append(top, verdict, tip, actions, foot);
    shadow.append(style, card);

    anchorTarget.parentNode.insertBefore(host, anchorTarget.nextSibling);
  });
}

async function initCanIAssistant() {
  try {
    if (!isAmazonProductPage(window.location.pathname)) return;

    const prefs = await chrome.storage.local.get({ enabled: true });
    if (prefs.enabled === false) return;

    const titleEl = document.getElementById("productTitle");
    const rawTitle = titleEl ? (titleEl.textContent || "").trim() : document.title;
    if (!rawTitle) return;

    const isFr = window.location.hostname.endsWith(".fr");
    const insight = detectProductInsight(rawTitle, isFr);
    if (insight) {
      mountInsightWidget(insight);
    }
  } catch {
    // Graceful silent fallback on unexpected page layouts
  }
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  void initCanIAssistant();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    isAmazonProductPage,
    buildTaggedAmazonSearch,
    detectProductInsight,
  };
}
