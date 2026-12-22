import { useI18n } from '@/i18n/I18nProvider';
import { Screen, TabHeader } from '@/ui';

/** 15 — Plus (structure de la phase 2 ; menu complet et partage en phase 6). */
export default function PlusScreen() {
  const { t } = useI18n();
  return <Screen header={<TabHeader title={t('plus.title')} />} testID="screen-plus" />;
}
