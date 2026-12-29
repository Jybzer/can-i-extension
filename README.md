# Can I ? — Extension Chrome, Edge & Firefox (Manifest V3)

[![Can I ? Hub](https://can-i.jybzer.workers.dev/api/badge.svg?lab=home&tier=info&label=Can+I+%3F+Hub&status=5+Free+Labs)](https://can-i.jybzer.workers.dev)
[![Can I Run This LLM?](https://can-i.jybzer.workers.dev/api/badge.svg?lab=llm&tier=ok&label=Can+I+Run+This+LLM%3F&status=2540%2B+GPU+Configs)](https://can-i-run-llm.jybzer.workers.dev)
[![Can-I-3D-Print](https://can-i.jybzer.workers.dev/api/badge.svg?lab=3d&tier=ok&label=Can-I-3D-Print&status=530%2B+3D+Profiles)](https://can-i-3d-print.jybzer.workers.dev)
[![Can-I-Self-Host](https://can-i.jybzer.workers.dev/api/badge.svg?lab=home&tier=ok&label=Can-I-Self-Host&status=560%2B+Mini-PC+%26+NAS)](https://can-i-self-host.jybzer.workers.dev)

Assistant léger et 100 % local qui affiche directement sur les fiches produits **Amazon.fr** et **Amazon.com** :
- Si un **Mini-PC silencieux** (Intel N100/N150, Beelink, GMKtec, Minisforum, Raspberry Pi 5…) ou un **NAS** (Synology, UGREEN NASync, QNAP, TerraMaster…) convient pour héberger ses photos, films et fichiers à la maison sans abonnement mensuel ;
- Si une **carte graphique (RTX / Radeon)** ou un **Mac Apple Silicon** fait tourner les modèles d'IA privée hors-ligne ;
- Si une **bobine de filament 3D 1,75 mm** ou une **imprimante 3D** demande un sécheur actif, une buse acier trempé ou une précaution AMS ;
- Les **accessoires indispensables souvent oubliés** (disques NAS 24h/24, SSD M.2, onduleur anti-coupure, sécheur de bobine) ainsi qu'un accès direct aux **Packs `.ZIP` prêts à l'emploi**.

## Écosystème Web Gratuit & Outils CLI (`npx`) / Free Web Calculators

| Outil / Web Lab | Usage immédiat (0 inscription) | Terminal CLI (`npm`) |
| :--- | :--- | :--- |
| **[Can I ? — Portail Universel](https://can-i.jybzer.workers.dev)** | Moteur de recherche unifié de compatibilité matérielle & conformité (5 laboratoires gratuits) | `npx can-i-tools` |
| **[Can I Run This LLM?](https://can-i-run-llm.jybzer.workers.dev)** | Vérificateur VRAM & vitesse réelle (`tok/s`) pour faire tourner DeepSeek, Llama, Qwen ou Mistral sur GPU NVIDIA/AMD et Mac Apple Silicon | `npx can-i-run-this-llm` |
| **[Can-I-3D-Print](https://can-i-3d-print.jybzer.workers.dev)** | Réglages buses, températures, séchage et compatibilité AMS/CFS pour 930+ combinaisons Imprimantes 3D × Filaments | `npx can-i-3d-print` |
| **[Can-I-Self-Host](https://can-i-self-host.jybzer.workers.dev)** | Compatibilité RAM, transcodage matériel et consommation électrique pour auto-héberger Immich, Jellyfin, Nextcloud ou Home Assistant | `npx can-i-self-host` |
| **[CyberActCheck](https://cyberactcheck.jybzer.workers.dev)** | Simulateur européen Cyber Resilience Act (CRA / ENISA Sept. 2026 & Déc. 2027) — SaaS, App Mobile, IoT, SDK & Open Source | `npx cyberactcheck` |
| **[FacturCheck](https://facturcheck.jybzer.workers.dev)** | Vérificateur Facturation Électronique 2026 (Factur-X / 216+ PDP DGFiP) & Souveraineté Cloud RGPD | `npx facturcheck` |

## Packages Prêts à Installer (Chrome, Edge, Brave & Firefox)

- **Chrome / Microsoft Edge / Brave (`v1.0.1`)** : [`dist/can-i-extension-v1.0.1.zip`](dist/can-i-extension-v1.0.1.zip) — ouvrez `chrome://extensions` ou `edge://extensions`, activez le **Mode développeur**, puis chargez le dossier décompressé.
- **Mozilla Firefox (`v1.0.2` — conforme AMO 2026 `gecko.data_collection_permissions`)** : [`dist/can-i-extension-firefox-v1.0.2.zip`](dist/can-i-extension-firefox-v1.0.2.zip) — prêt pour `addons.mozilla.org` ou test via `about:debugging#/runtime/this-firefox`.

## Confidentialité & Sécurité

- **Manifest V3 strict** : aucune requête réseau externe automatique, aucun serveur tiers, aucun cookie ou traceur.
- **Une seule permission** (`storage`) utilisée uniquement pour mémoriser le bouton Actif / Désactivé du menu.
- Déclaration complète disponible dans [`CHROMEWEBSTORE.md`](CHROMEWEBSTORE.md).
