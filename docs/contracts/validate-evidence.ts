/**
 * Vérifie les schémas de docs/contracts/api-contract.ts contre les réponses brutes
 * réellement capturées. Exécution : voir docs/evidence/README.md.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { ZodError } from 'zod';
import {
  NowPlayingResponseSchema,
  OnDemandResponseSchema,
  displayTitle,
  resolveApiUrl,
} from './api-contract.ts';

const here = dirname(fileURLToPath(import.meta.url));
const evidenceDir = resolve(here, '../evidence');

function readJson(relativePath: string): unknown {
  return JSON.parse(readFileSync(resolve(evidenceDir, relativePath), 'utf8')) as unknown;
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`ASSERTION FAILED: ${message}`);
}

const failures: string[] = [];

try {
  const nowPlaying = NowPlayingResponseSchema.parse(readJson('nowplaying-524.json'));
  console.log(
    `PASS nowplaying-524.json -> station=${nowPlaying.station.id} "${nowPlaying.station.name}" shortcode=${nowPlaying.station.shortcode}`,
  );
  assert(nowPlaying.station.id === 524, 'station.id doit valoir 524');
  assert(nowPlaying.station.name === 'RADIO IQRA BF', 'station.name doit être RADIO IQRA BF');
  assert(nowPlaying.station.shortcode === 'radio_iqra_bf', 'shortcode inattendu');
  assert(nowPlaying.now_playing.song.art.length > 0, 'now_playing.song.art doit être renseigné');
  assert(
    resolveApiUrl('/api/station/524/ondemand/download/x', 'https://a10.asurahosting.com') ===
      'https://a10.asurahosting.com/api/station/524/ondemand/download/x',
    'résolution URL relative',
  );
} catch (error) {
  failures.push(
    `nowplaying-524.json: ${error instanceof ZodError ? JSON.stringify(error.issues) : String(error)}`,
  );
}

try {
  const onDemand = OnDemandResponseSchema.parse(readJson('ondemand-524.json'));
  console.log(`PASS ondemand-524.json -> ${onDemand.length} éléments`);
  assert(onDemand.length === 10, '10 éléments attendus dans la capture');
  for (const item of onDemand) {
    const resolved = resolveApiUrl(item.download_url, 'https://a10.asurahosting.com');
    assert(resolved !== null, `download_url non résolvable pour ${item.track_id}`);
    assert(resolved.includes(item.track_id), `track_id absent de download_url pour ${item.track_id}`);
    assert(displayTitle(item.media).length > 0, `titre vide pour ${item.track_id}`);
    assert(displayTitle(item.media) === displayTitle(item.media).trim(), 'titre non trimé');
  }
  const first = onDemand[0];
  assert(first !== undefined, 'premier élément absent');
  assert(first.media.art.length > 0, 'art du premier élément renseigné');
  console.log(`PASS normalisation titres -> exemple="${displayTitle(first.media)}"`);
} catch (error) {
  failures.push(
    `ondemand-524.json: ${error instanceof ZodError ? JSON.stringify(error.issues) : String(error)}`,
  );
}

try {
  NowPlayingResponseSchema.parse({ station: {}, listeners: {} });
  failures.push('un payload incomplet aurait dû être rejeté');
} catch (error) {
  if (error instanceof ZodError) {
    console.log(`PASS rejet payload incomplet -> ${error.issues.length} champs manquants signalés`);
  } else {
    failures.push(`rejet payload incomplet: erreur inattendue ${String(error)}`);
  }
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exit(1);
}
console.log('Tous les contrats sont conformes aux réponses réelles.');
