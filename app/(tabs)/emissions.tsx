import { useI18n } from '@/i18n/I18nProvider';
import { Screen, TabHeader } from '@/ui';

/** 06 — Catalogue des émissions (structure de la phase 2 ; contenu réel en phase 4). */
export default function EmissionsScreen() {
  const { t } = useI18n();
  return <Screen header={<TabHeader title={t('catalog.title')} />} testID="screen-emissions" />;
}
