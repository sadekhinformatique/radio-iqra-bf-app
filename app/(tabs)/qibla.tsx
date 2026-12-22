import { useI18n } from '@/i18n/I18nProvider';
import { Screen, TabHeader } from '@/ui';

/** 13 — Qibla (structure de la phase 2 ; boussole et repli degrés en phase 5). */
export default function QiblaScreen() {
  const { t } = useI18n();
  return <Screen header={<TabHeader title={t('qibla.title')} />} testID="screen-qibla" />;
}
