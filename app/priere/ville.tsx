import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 11 — Ville et méthode de calcul (structure de la phase 2 ; phase 5). */
export default function CityScreen() {
  const { t } = useI18n();
  return <Screen header={<DetailHeader title={t('city.title')} />} testID="screen-city" />;
}
