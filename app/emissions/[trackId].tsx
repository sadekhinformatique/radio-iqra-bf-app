import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 07 — Détail d'une émission (structure de la phase 2 ; contenu réel en phase 4). */
export default function EmissionDetailScreen() {
  const { t } = useI18n();
  return <Screen header={<DetailHeader title={t('detail.title')} />} testID="screen-emission-detail" />;
}
