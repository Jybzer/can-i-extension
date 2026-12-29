# Can I ? — Extension Chrome & Edge (Manifest V3)

[![Can I ? Hub](https://can-i.jybzer.workers.dev/api/badge.svg?lab=home&tier=info&label=Can+I+%3F+Hub&status=3+Free+Labs)](https://can-i.jybzer.workers.dev)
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
| **[Can I ? — Portail Universel](https://can-i.jybzer.workers.dev)** | Moteur de recherche unifié de compatibilité matérielle (IA locale, Impression 3D, Serveur Maison) | — |
| **[Can I Run This LLM?](https://can-i-run-llm.jybzer.workers.dev)** | Vérificateur VRAM & vitesse réelle (`tok/s`) pour faire tourner DeepSeek, Llama, Qwen ou Mistral sur GPU NVIDIA/AMD et Mac Apple Silicon | `npx can-i-run-this-llm` |
| **[Can-I-3D-Print](https://can-i-3d-print.jybzer.workers.dev)** | Réglages buses, températures, séchage et compatibilité AMS/CFS pour 530+ combinaisons Imprimantes 3D × Filaments | `npx can-i-3d-print` |
| **[Can-I-Self-Host](https://can-i-self-host.jybzer.workers.dev)** | Compatibilité RAM, transcodage matériel et consommation électrique pour auto-héberger Immich, Jellyfin, Nextcloud ou Home Assistant | `npx can-i-self-host` |

## Tester ou installer en 30 secondes sur votre PC (Chrome, Brave ou Edge)

1. Téléchargez et décompressez le fichier [`dist/can-i-extension-v1.0.1.zip`](dist/can-i-extension-v1.0.1.zip) dans un dossier sur votre ordinateur (ou utilisez directement ce dossier).
2. Ouvrez `chrome://extensions` (sur Chrome) ou `edge://extensions` (sur Edge).
3. Activez le bouton **Mode développeur** en haut à droite, puis cliquez sur **Charger l'extension non empaquetée** et sélectionnez le dossier décompressé.
4. Rendez-vous sur n'importe quelle fiche Amazon d'un Mini-PC N100, d'un NAS Synology, d'une carte RTX ou d'une bobine PLA/PETG : l'encart conseil **Can I ?** apparaît automatiquement sous le prix !

## Confidentialité & Sécurité

- **Manifest V3 strict** : aucune requête réseau externe automatique, aucun serveur tiers, aucun cookie ou traceur.
- **Une seule permission** (`storage`) utilisée uniquement pour mémoriser le bouton Actif / Désactivé du menu.
- Déclaration complète disponible dans [`CHROMEWEBSTORE.md`](CHROMEWEBSTORE.md).
