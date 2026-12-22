import { Screen, TabHeader } from '@/ui';

/**
 * 03 — Accueil Direct (structure de la phase 2).
 * Le lecteur global, les états réels et les métadonnées API sont intégrés en phase 3.
 */
export default function DirectScreen() {
  return <Screen header={<TabHeader brand />} testID="screen-direct" />;
}
