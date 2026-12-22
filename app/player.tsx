import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 04 — Lecteur plein écran (structure de la phase 2 ; lecteur global en phase 3). */
export default function PlayerScreen() {
  const { t } = useI18n();
  return <Screen header={<DetailHeader title={t('player.title')} />} testID="screen-player" />;
}
