import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 16 — Contact (structure de la phase 2 ; état « coordonnées non fournies » en phase 6). */
export default function ContactScreen() {
  const { t } = useI18n();
  return <Screen header={<DetailHeader title={t('contact.title')} />} testID="screen-contact" />;
}
