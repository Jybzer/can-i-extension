# Can I ? — Extension Chrome & Edge (Manifest V3)

Assistant léger et 100 % local qui affiche directement sur les fiches produits **Amazon.fr** et **Amazon.com** :
- Si un **Mini-PC silencieux** (Intel N100/N150, Beelink, GMKtec, Minisforum, Raspberry Pi 5…) ou un **NAS** (Synology, UGREEN NASync, QNAP, TerraMaster…) convient pour héberger ses photos, films et fichiers à la maison sans abonnement mensuel ;
- Si une **carte graphique (RTX / Radeon)** ou un **Mac Apple Silicon** fait tourner les modèles d'IA privée hors-ligne ;
- Si une **bobine de filament 3D 1,75 mm** ou une **imprimante 3D** demande un sécheur actif, une buse acier trempé ou une précaution AMS ;
- Les **accessoires indispensables souvent oubliés** (disques NAS 24h/24, SSD M.2, onduleur anti-coupure, sécheur de bobine) ainsi qu'un accès direct aux **Packs `.ZIP` prêts à l'emploi**.

## Tester ou installer en 30 secondes sur votre PC (Chrome, Brave ou Edge)

1. Téléchargez et décompressez le fichier [`dist/can-i-extension-v1.0.0.zip`](dist/can-i-extension-v1.0.0.zip) dans un dossier sur votre ordinateur (ou utilisez directement ce dossier).
2. Ouvrez `chrome://extensions` (sur Chrome) ou `edge://extensions` (sur Edge).
3. Activez le bouton **Mode développeur** en haut à droite, puis cliquez sur **Charger l'extension non empaquetée** et sélectionnez le dossier décompressé.
4. Rendez-vous sur n'importe quelle fiche Amazon d'un Mini-PC N100, d'un NAS Synology, d'une carte RTX ou d'une bobine PLA/PETG : l'encart conseil **Can I ?** apparaît automatiquement sous le prix !

## Publier sur le Chrome Web Store

L'archive prête à soumettre au Chrome Web Store se trouve dans :
- `dist/can-i-extension-v1.0.0.zip` (contient uniquement `manifest.json`, `icons/`, `content/` et `popup/`, sans fichiers de développement)
- Toutes les réponses prêtes à copier-coller pour le formulaire Google (description, justification de la permission `storage`, déclaration de confidentialité) sont dans [`CHROMEWEBSTORE.md`](CHROMEWEBSTORE.md)
- Une capture d'écran officielle `1280×800` est fournie dans `store-assets/screenshot-1280x800.png`

## Confidentialité & Sécurité

- **Manifest V3 strict** : aucune requête réseau externe, aucun serveur tiers, aucun cookie ou traceur.
- **Une seule permission** (`storage`) utilisée uniquement pour mémoriser le bouton Actif / Désactivé du menu.
