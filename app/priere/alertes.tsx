import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 12 — Alertes de prière (structure de la phase 2 ; notifications locales en phase 5). */
export default function PrayerAlertsScreen() {
  const { t } = useI18n();
  return <Screen header={<DetailHeader title={t('alerts.title')} />} testID="screen-alerts" />;
}
