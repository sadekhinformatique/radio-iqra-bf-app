import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 18 — Paramètres (structure de la phase 2 ; réglages complets en phase 6). */
export default function SettingsScreen() {
  const { t } = useI18n();
  return <Screen header={<DetailHeader title={t('settings.title')} />} testID="screen-settings" />;
}
