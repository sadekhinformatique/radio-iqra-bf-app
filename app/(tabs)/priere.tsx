import { useI18n } from '@/i18n/I18nProvider';
import { Screen, TabHeader } from '@/ui';

/** 10 — Prière (structure de la phase 2 ; calcul local et alertes en phase 5). */
export default function PriereScreen() {
  const { t } = useI18n();
  return <Screen header={<TabHeader title={t('prayer.title')} />} testID="screen-priere" />;
}
