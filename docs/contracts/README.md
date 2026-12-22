# Contrats API — vérification reproductible

Fichiers :

- `api-contract.ts` : schémas Zod et types inférés utilisés comme référence pour la phase 2 ;
- `validate-evidence.ts` : vérifie les schémas contre `../evidence/nowplaying-524.json` et `../evidence/ondemand-524.json`, ainsi que le rejet d'un payload incomplet.

## Procédure (Windows, sans polluer le projet)

Prérequis : Node ≥ 22.18 (exécution TypeScript native) et accès npm.

```powershell
$src  = Resolve-Path "radio-iqra-bf-app\docs"
$work = Join-Path $env:TEMP "iqra-contract-check"
if (Test-Path $work) { Remove-Item -Recurse -Force $work }
New-Item -ItemType Directory -Path "$work\contracts","$work\evidence" | Out-Null

Set-Content "$work\package.json" '{"private":true,"type":"module"}'
Push-Location $work
cmd /c "npm.cmd install --no-audit --no-fund zod@4.6.7 typescript@latest @types/node@latest"
Pop-Location

Copy-Item "$src\contracts\*"   "$work\contracts"
Copy-Item "$src\evidence\nowplaying-524.json","$src\evidence\ondemand-524.json" "$work\evidence"

Set-Content "$work\tsconfig.json" '{"compilerOptions":{"target":"ES2022","module":"NodeNext","moduleResolution":"NodeNext","strict":true,"noUncheckedIndexedAccess":true,"noEmit":true,"allowImportingTsExtensions":true,"skipLibCheck":true,"types":["node"]},"include":["contracts/api-contract.ts","contracts/validate-evidence.ts"]}'

Push-Location $work
cmd /c "npx.cmd tsc --noEmit"; Write-Output "tsc_exit=$LASTEXITCODE"
node "$work\contracts\validate-evidence.ts"; Write-Output "node_exit=$LASTEXITCODE"
Pop-Location
```

## Résultat attendu (obtenu le 22/12/2026)

```text
tsc_exit=0
PASS nowplaying-524.json -> station=524 "RADIO IQRA BF" shortcode=radio_iqra_bf
PASS ondemand-524.json -> 10 éléments
PASS normalisation titres -> exemple="de deshonore pas le peche de ton frere karansamba"
PASS rejet payload incomplet -> 29 champs manquants signalés
Tous les contrats sont conformes aux réponses réelles.
node_exit=0
```
