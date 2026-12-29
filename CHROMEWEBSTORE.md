# Microsoft Edge Add-ons, Mozilla Firefox Add-ons & Chrome Web Store Listing — Can I ? — Compatibilité Mini-PC, IA & 3D

> Last Updated: 2026-12-29

## Store Listing

**Extension Name** [REQUIRED — exact match with `manifest.json` `name` (40 chars)]
Can I ? — Compatibilité Mini-PC, IA & 3D

**Short Description** [REQUIRED — 130 chars (<= 132 max)]
Affiche sur Amazon si un Mini-PC, NAS, GPU ou filament 3D est compatible avec vos usages (Cloud maison, IA privée, impression 3D).

**Detailed Description** [REQUIRED — Plain text ready to paste into Microsoft Partner Center & Chrome Web Store]
Vérifiez en un coup d'œil pendant vos achats sur Amazon si un Mini-PC, un boîtier NAS, une carte graphique, un Mac, une imprimante 3D ou une bobine de filament correspond vraiment à votre besoin — sans jargon technique.

FONCTIONNALITÉS PRINCIPALES
• Mini-PC silencieux et boîtiers NAS : estimation de la consommation électrique annuelle (24h/24) pour remplacer vos abonnements Cloud à la maison (photos, films 4K, documents) et rappel des disques ou protections électriques adaptés.
• Cartes graphiques PC et ordinateurs Mac : aperçu immédiat des modèles d'intelligence artificielle privés capables de tourner hors-ligne selon la mémoire disponible.
• Imprimantes 3D et bobines de filament 1.75 mm : alertes claires sur l'humidité des bobines, l'usure des buses sur matériaux abrasifs et la compatibilité avec les chargeurs multi-couleurs.
• Accès rapide en un clic à nos trois simulateurs gratuits (Cloud Maison, IA Privée, Impression 3D) et au portail central Can I ? depuis l'icône de votre barre d'outils, avec un interrupteur pour activer ou désactiver l'assistant à tout moment.

COMMENT L'UTILISER
1. Installez l'extension dans Microsoft Edge ou Google Chrome.
2. Ouvrez une fiche produit de Mini-PC, NAS, carte graphique, imprimante 3D ou bobine de filament sur Amazon.fr ou Amazon.com.
3. Consultez la fiche conseil qui s'affiche automatiquement sous le prix du produit, ou cliquez sur l'icône « Can I ? » en haut à droite du navigateur pour ouvrir les calculateurs complets.

VIE PRIVÉE & CONFIDENTIALITÉ
Aucune inscription requise. Cette extension fonctionne à 100 % localement sur votre ordinateur : aucune donnée personnelle, aucun historique de navigation et aucune donnée de panier ne sont collectés ni envoyés vers un serveur externe. Certains liens vers des accessoires compatibles incluent un code partenaire Amazon permettant de financer gratuitement nos simulateurs, sans surcoût pour vous.

PERMISSIONS UTILISÉES
• Stockage local : mémorise uniquement sur votre appareil l'état de l'interrupteur Actif / Inactif.
• Accès aux fiches Amazon.fr et Amazon.com : lit uniquement le titre du produit affiché à l'écran pour présenter le diagnostic de compatibilité correspondant.

ASSISTANCE
Une question ou une suggestion de matériel ? Écrivez-nous à : canirunllm@duck.com
Portail officiel : https://can-i.jybzer.workers.dev/

Version 1.0.1 — Ajout de l'icône 32px haute définition pour Microsoft Edge, lien vers la politique de confidentialité dédiée et intégration du portail central Can I ? (2 654+ fiches matériel).

**Category** [REQUIRED]
Shopping

**Single Purpose** [REQUIRED — Reviewer Notes / Certification Notes]
Displays local hardware compatibility summaries and compatible accessory links directly on Amazon.fr and Amazon.com product pages for Mini-PCs, NAS enclosures, GPUs/Macs, and 3D printing supplies.

**Primary Language** [REQUIRED]
French (fr)

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Edge Store Logo [REQUIRED on Edge] | 300×300 PNG | ✅ Ready | `store-assets/edge-logo-300x300.png` |
| Chrome Store Icon [REQUIRED on Chrome] | 128×128 PNG | ✅ Ready | `icons/icon-128.png` |
| Toolbar Icon 48 | 48×48 PNG | ✅ Ready | `icons/icon-48.png` |
| Toolbar Icon 32 | 32×32 PNG | ✅ Ready | `icons/icon-32.png` |
| Toolbar Icon 16 | 16×16 PNG | ✅ Ready | `icons/icon-16.png` |
| Screenshot 1 (Amazon Card) [REQUIRED] | 1280×800 PNG | ✅ Ready | `store-assets/screenshot-1-amazon-1280x800.png` |
| Screenshot 2 (Toolbar Popup) [RECOMMENDED] | 1280×800 PNG | ✅ Ready | `store-assets/screenshot-2-popup-1280x800.png` |
| Small Promo Tile [RECOMMENDED] | 440×280 PNG | ✅ Ready | `store-assets/promo-tile-440x280.png` |

## Permissions Justification (Notes for Certification / Reviewers)

| Permission | Type | Justification |
|------------|------|---------------|
| `storage` | permissions | Saves only the user's local On/Off toggle preference (`enabled: true/false`) via `chrome.storage.local` on their own device so they can pause or resume compatibility cards at any time. Zero data leaves the device. |
| `https://www.amazon.fr/*` | content_scripts | Reads `#productTitle` locally on Amazon.fr product pages (`/dp/...`) to render an inline Shadow DOM hardware compatibility card for Mini-PCs, NAS devices, GPUs, and 3D printing spools. |
| `https://www.amazon.com/*` | content_scripts | Reads `#productTitle` locally on Amazon.com product pages (`/dp/...`) to render an inline Shadow DOM hardware compatibility card for Mini-PCs, NAS devices, GPUs, and 3D printing spools. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
https://can-i.jybzer.workers.dev/privacy

## Distribution

**Visibility**: Public
**Regions**: All regions

## Developer Info

**Publisher Name**: Can I ? Hardware Labs
**Contact Email**: canirunllm@duck.com
**Support URL**: https://can-i.jybzer.workers.dev/
**Homepage URL**: https://can-i.jybzer.workers.dev/

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.0.2 (Firefox AMO) | 2026-12-29 | Dedicated Mozilla Firefox Add-ons (AMO) Manifest V3 package (`dist/can-i-extension-firefox-v1.0.2.zip`) with mandatory `browser_specific_settings.gecko.id`, `strict_min_version: "140.0"`, and `data_collection_permissions: { "required": ["none"] }`. | Ready |
| 1.0.1 (Edge / Chrome) | 2026-12-28 | Added 300×300 Edge Store logo, 32×32 toolbar icon, 2 high-DPI 1280×800 screenshots, 440×280 promo tile, and dedicated `/privacy` URL on `can-i.jybzer.workers.dev`. | In Review (Edge) |
| 1.0.0 | 2026-12-27 | Initial release supporting Mini-PCs, NAS boxes, GPUs/Macs, and 3D printing spools on Amazon FR & US. | Archived |
