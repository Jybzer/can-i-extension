# Chrome Web Store Listing — Can I ? — Assistant Compatibilité Mini-PC, IA & 3D

> Last Updated: 2026-12-27

## Store Listing

**Extension Name**
Can I ? — Assistant Compatibilité Mini-PC, IA & 3D

**Short Description**
Affiche sur Amazon si un Mini-PC, NAS, GPU ou filament 3D est compatible avec vos usages (Cloud maison, IA privée, impression 3D).

**Detailed Description**
Vérifiez en un coup d'œil pendant vos achats sur Amazon si un Mini-PC, un boîtier NAS, une carte graphique, une imprimante 3D ou une bobine de filament correspond vraiment à votre besoin — sans jargon technique.

Ce que l'assistant affiche automatiquement sur les fiches produits compatibles :
Mini-PC et boîtiers NAS : estimation de consommation électrique annuelle pour remplacer vos abonnements Cloud à la maison (photos, films, documents) et rappel des disques ou protections électriques adaptés.
Cartes graphiques et ordinateurs Mac : aperçu des modèles d'intelligence artificielle privés capables de tourner hors-ligne selon la mémoire disponible.
Imprimantes 3D et bobines de filament 1.75 mm : alertes simples sur l'humidité, les buses renforcées pour matériaux abrasifs et la compatibilité multi-couleurs.
Accès rapide en un clic à nos quatre simulateurs gratuits depuis l'icône de votre navigateur, avec un interrupteur pour activer ou désactiver l'affichage à tout moment.

Respect total de votre vie privée :
Aucune création de compte requise. Aucune donnée personnelle, aucun historique de navigation ni aucune donnée d'achat ne sont collectés ou envoyés vers un serveur externe. Certains liens vers des accessoires compatibles sont des liens partenaires Amazon permettant de financer gratuitement nos outils.

Assistance et retours : canirunllm@duck.com

**Category**
Shopping

**Single Purpose**
Displays hardware compatibility tips and required accessories directly on Amazon product pages for Mini-PCs, NAS devices, GPUs, and 3D printing supplies.

**Primary Language**
French

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon | 128×128 PNG | ✅ Ready | `icons/icon-128.png` |
| Toolbar Icon 48 | 48×48 PNG | ✅ Ready | `icons/icon-48.png` |
| Toolbar Icon 16 | 16×16 PNG | ✅ Ready | `icons/icon-16.png` |
| Screenshot 1 | 1280×800 PNG | ✅ Ready | `store-assets/screenshot-1280x800.png` |

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `storage` | permissions | Stores the user's local on/off toggle preference on their own device so they can pause or resume product compatibility cards at any time without transmitting data externally. |
| `https://www.amazon.fr/*` | content_scripts | Reads the product title on Amazon.fr product pages locally in the browser to display the matching compatibility summary and compatible accessory links. |
| `https://www.amazon.com/*` | content_scripts | Reads the product title on Amazon.com product pages locally in the browser to display the matching compatibility summary and compatible accessory links. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL**
https://can-i-self-host.jybzer.workers.dev/legal

## Distribution

**Visibility**: Public
**Regions**: All regions

## Developer Info

**Publisher Name**: Can-I Network
**Contact Email**: canirunllm@duck.com
**Support URL / Email**: mailto:canirunllm@duck.com
**Homepage URL**: https://can-i-self-host.jybzer.workers.dev/

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.0.0 | 2026-12-27 | Initial release supporting Mini-PCs, NAS boxes, GPUs/Macs, and 3D printing spools on Amazon FR & US. | Ready |
