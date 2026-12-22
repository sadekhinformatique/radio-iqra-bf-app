# SUIVI — journal des phases

Projet : application mobile **RADIO IQRA BF** (React Native / Expo / TypeScript).
Dernière mise à jour : 22/12/2026 — fin de la phase 1 (audit), **validation utilisateur en attente**.

## Vue d'ensemble

| Phase | Contenu | Statut | Validation |
|---|---|---|---|
| 1 | Audit, documentation, appels API réels, preuves, contrats Types/Zod, `PLAN.md` | **Livré — en attente de validation** | Gate avant phase 2 |
| 2 | Initialisation Expo + design system natif + i18n FR/AR RTL + thèmes + navigation | À venir | — |
| 3 | Lecteur audio global (`expo-audio`), direct, plein écran, mini-lecteur, arrière-plan | À venir | — |
| 4 | Émissions on-demand, détail, recherche, favoris, téléchargements hors ligne | À venir | — |
| 5 | Horaires de prière, ville/calcul, alertes locales, Qibla, calibration | À venir | — |
| 6 | Menu Plus, Contact, À propos, Paramètres, Langue, Confidentialité, états manquants | À venir | — |
| 7 | Tests (unitaires, intégration, terrain), qualité, `expo-doctor`, builds EAS, docs publication | À venir | — |
| 8 | Recette finale contre la définition de terminé, tableau exigence/preuve, corrections | À venir | — |

## Phase 1 — audit (22/12/2026)

### Fait

- Inventaire du workspace : `stitch_radio_iqra_mobile_design_system/` (13 fichiers), aucun projet app préexistant. Création de `radio-iqra-bf-app/` pour les preuves et la documentation.
- Lecture intégrale des 13 fichiers de maquette (design system, architecture des 20 écrans, maquette interactive, planche d'identité, `01`, `02`, `03`, `04`, `04b`, `04c`, `04d`, `04e`, `05`).
- 12 séries d'appels réels exécutés et archivés dans `docs/evidence/` ; synthèse dans `docs/evidence/README.md`.
- Confirmation station 524 = `RADIO IQRA BF` (`shortcode: radio_iqra_bf`).
- Documentation officielle consultée : Expo SDK 58 (`expo-audio` ~58.0.12, `expo-location` ~58.0.24, `expo-notifications` ~58.1.12, `expo-file-system` ~58.0.18, `expo-router` ~58.1.1, onglets JS, `expo-network` ~58.0.6), documentation `UNUserNotificationCenter` d'Apple ; versions `bundledNativeModules.json` d'Expo 58.1.4 vérifiées via npm/unpkg.
- Contrats Types/Zod rédigés dans `docs/contracts/api-contract.ts` et validés contre les réponses brutes ; test de rejet d'un payload incomplet.
- Rédaction de `PLAN.md`, `BLOCAGES.md`, `docs/evidence/README.md`, `SUIVI.md`.

### Vérifications exécutées

Aucun projet applicatif n'est encore initialisé (gate de validation) : `tsc`, lint, tests et `expo-doctor` côté application seront exécutés à partir de la phase 2.

Contrôle isolé des contrats (copie temporaire dans `%TEMP%\iqra-contract-check`, Node v26.14.0, Zod 4.6.7, TypeScript `tsc --noEmit` strict + `noUncheckedIndexedAccess`) :

```text
--- tsc --noEmit
tsc_exit=0
--- node validate-evidence
PASS nowplaying-524.json -> station=524 "RADIO IQRA BF" shortcode=radio_iqra_bf
PASS ondemand-524.json -> 10 éléments
PASS normalisation titres -> exemple="de deshonore pas le peche de ton frere karansamba"
PASS rejet payload incomplet -> 29 champs manquants signalés
Tous les contrats sont conformes aux réponses réelles.
node_exit=0
```

### Preuves API principales (sorties brutes résumées)

- `GET /api/nowplaying/524` → `200 OK`, JSON, `station.id=524`, `station.name="RADIO IQRA BF"`, `station.shortcode="radio_iqra_bf"`, `listen_url=https://a10.asurahosting.com:8170/radio.mp3`, `hls_url=https://a10.asurahosting.com/hls/radio_iqra_bf/live.m3u8`, `hls_is_default=true`, `live.is_live=true`, `is_online=true`.
- `GET /api/ondemand/524` → `200 OK`, 10 éléments, champs stricts `track_id`, `download_url` (relatif), `media` ; ni durée ni date.
- `HEAD` téléchargement MP3 → `200 OK`, `audio/mpeg`, `Content-Length: 25019151`, `Accept-Ranges: bytes` ; plage `0-4095` → `206`, en-tête ID3 présent.
- `GET` flux MP3 `:8170` avec plage → `206`, `Server: Icecast`, `icy-br: 192`, MPEG audio.
- `GET` master HLS → `200`, 3 variantes AAC ; segment immédiat `aac_hifi_2_…ts` → `206`, `Content-Type: video/mp2t`.
- `GET` art on-demand avec `-L` → `302` puis `200`, `image/png`, 1 011 512 octets.
- DNS `radioiqraburkina.com` et `www.radioiqraburkina.com` → **NXDOMAIN**.

### Non testé à ce stade

- Tout comportement applicatif (aucun code d'application).
- Audio en arrière-plan, écran verrouillé, permissions, notifications, capteurs, téléphone réel.
- Builds EAS/APK/AAB (comptes absents).

### Prochaine étape

1. Validation du présent plan par l'utilisateur.
2. Phase 2 : initialisation Expo SDK 58 dans `radio-iqra-bf-app/`, `git init` (dépôt applicatif), installation via `npx expo install`, `npx expo-doctor`, design system natif.
