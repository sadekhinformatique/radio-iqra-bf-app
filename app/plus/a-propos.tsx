import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 17 — À propos (structure de la phase 2 ; contenu réel en phase 6). */
export default function AboutScreen() {
  const { t } = useI18n();
  return <Screen header={<DetailHeader title={t('about.title')} />} testID="screen-about" />;
}
