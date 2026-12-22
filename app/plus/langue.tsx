import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 19 — Langue (structure de la phase 2 ; sélection FR/AR et rechargement contrôlé en phase 6). */
export default function LanguageScreen() {
  const { t } = useI18n();
  return <Screen header={<DetailHeader title={t('language.title')} />} testID="screen-language" />;
}
