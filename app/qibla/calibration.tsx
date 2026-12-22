import { useI18n } from '@/i18n/I18nProvider';
import { DetailHeader, Screen } from '@/ui';

/** 14 — Calibration de la boussole (structure de la phase 2 ; capteur en phase 5). */
export default function QiblaCalibrationScreen() {
  const { t } = useI18n();
  return (
    <Screen header={<DetailHeader title={t('calibration.title')} />} testID="screen-calibration" />
  );
}
