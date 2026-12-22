import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 20 — Confidentialité (structure de la phase 2 ; état « document non fourni » en phase 6). */
export default function PrivacyScreen() {
  const { t } = useI18n();
  return (
    <Screen header={<DetailHeader title={t('privacy.title')} />} testID="screen-privacy" />
  );
}
