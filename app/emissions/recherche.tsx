import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 08 — Recherche locale dans le catalogue (structure de la phase 2 ; phase 4). */
export default function SearchScreen() {
  const { t } = useI18n();
  return <Screen header={<DetailHeader title={t('search.title')} />} testID="screen-search" />;
}
