import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 09 — Favoris et émissions hors ligne (structure de la phase 2 ; phase 4). */
export default function LibraryScreen() {
  const { t } = useI18n();
  return (
    <Screen header={<DetailHeader title={t('library.title')} />} testID="screen-library" />
  );
}
