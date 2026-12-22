import { router } from 'expo-router';
import * as Notifications from 'expo-notifications';
import { useEffect, useState } from 'react';
import { Linking, Platform, Pressable, View } from 'react-native';

import { useI18n } from '@/i18n/I18nProvider';
import { planPrayerAlerts } from '@/prayer/alerts';
import { PRAYER_ALERT_NAMES, type PrayerAlertName } from '@/prayer/prayerTimes';
import { usePrayer } from '@/prayer/PrayerProvider';
import { useTheme } from '@/theme/ThemeProvider';
import { layout, spacing } from '@/theme/tokens';
import { AppText, Button, Card, DetailHeader, Icon, Screen, StateView } from '@/ui';
import { formatClock } from '@/utils/format';

const CHANNEL_ID = 'prayer-alerts';

/** 12 — Alertes de prière : notifications locales planifiées 7 jours, test réel, permissions honnêtes. */
export default function PrayerAlertsScreen() {
  const { t } = useI18n();
  const { colors } = useTheme();
  const {
    preferences,
    setAlertsEnabled,
    toggleAlertPrayer,
  } = usePrayer();
  const [busy, setBusy] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [plannedCount, setPlannedCount] = useState<number | null>(null);
  const [testSent, setTestSent] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'android') return;
    void Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: t('alerts.channelName'),
      description: t('alerts.channelDescription'),
      importance: Notifications.AndroidImportance.HIGH, // eslint-disable-line import/namespace
    }).catch(() => undefined);
  }, [t]);

  const schedule = async (prayers: readonly PrayerAlertName[]): Promise<number> => {
    if (!preferences.city) return 0;
    await Notifications.cancelAllScheduledNotificationsAsync();
    const planned = planPrayerAlerts(
      preferences.city,
      { method: preferences.method, madhab: preferences.madhab },
      prayers,
      new Date(),
    );
    for (const alert of planned) {
      const prayerLabel = t(`prayer.${alert.prayer}`);
      await Notifications.scheduleNotificationAsync({
        content: {
          title: t('alerts.prayerTitle', { prayer: prayerLabel }),
          body: t('alerts.prayerBody', {
            prayer: prayerLabel,
            time: formatClock(alert.date),
          }),
          sound: 'default',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: alert.date,
          channelId: CHANNEL_ID,
        },
      });
    }
    return planned.length;
  };

  const handleEnable = async (): Promise<void> => {
    setBusy(true);
    setPermissionDenied(false);
    try {
      const permission = await Notifications.requestPermissionsAsync();
      if (!permission.granted) {
        setPermissionDenied(true);
        return;
      }
      const saved = await setAlertsEnabled(true);
      if (saved) setPlannedCount(await schedule(preferences.alertPrayers));
    } catch {
      setPermissionDenied(true);
    } finally {
      setBusy(false);
    }
  };

  const handleDisable = async (): Promise<void> => {
    setBusy(true);
    try {
      await setAlertsEnabled(false);
      await Notifications.cancelAllScheduledNotificationsAsync();
      setPlannedCount(0);
    } catch {
      setPlannedCount(null);
    } finally {
      setBusy(false);
    }
  };

  const handleTogglePrayer = async (prayer: PrayerAlertName): Promise<void> => {
    const next = preferences.alertPrayers.includes(prayer)
      ? preferences.alertPrayers.filter((item) => item !== prayer)
      : [...preferences.alertPrayers, prayer];
    await toggleAlertPrayer(prayer);
    if (preferences.alertsEnabled) {
      try {
        setPlannedCount(await schedule(next));
      } catch {
        setPlannedCount(null);
      }
    }
  };

  const handleTest = async (): Promise<void> => {
    setTestSent(false);
    setPermissionDenied(false);
    try {
      const permission = await Notifications.requestPermissionsAsync();
      if (!permission.granted) {
        setPermissionDenied(true);
        return;
      }
      await Notifications.scheduleNotificationAsync({
        content: {
          title: t('alerts.testTitle'),
          body: t('alerts.testBody'),
          sound: 'default',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: new Date(Date.now() + 5000),
          channelId: CHANNEL_ID,
        },
      });
      setTestSent(true);
    } catch {
      setPermissionDenied(true);
    }
  };

  return (
    <Screen header={<DetailHeader title={t('alerts.title')} />} testID="screen-alerts">
      <AppText variant="bodyMd" color={colors.onSurfaceVariant}>
        {t('alerts.intro')}
      </AppText>

      {preferences.city === null ? (
        <StateView
          kind="info"
          icon="notifications"
          title={t('alerts.noCity')}
          actionLabel={t('alerts.chooseCity')}
          onAction={() => router.push('/priere/ville')}
        />
      ) : (
        <>
          <Card style={{ gap: spacing.sm }}>
            <Button
              label={
                busy
                  ? t('alerts.enabling')
                  : preferences.alertsEnabled
                    ? t('alerts.disable')
                    : t('alerts.enable')
              }
              onPress={() => {
                void (preferences.alertsEnabled ? handleDisable() : handleEnable());
              }}
              loading={busy}
              icon={preferences.alertsEnabled ? 'notifications_off' : 'notifications_active'}
              variant={preferences.alertsEnabled ? 'outline' : 'primary'}
              testID="alerts-toggle"
            />
            {permissionDenied ? (
              <View style={{ gap: spacing.xs }} accessibilityRole="alert">
                <AppText variant="bodySm" color={colors.error}>
                  {t('alerts.permissionDenied')}
                </AppText>
                <Button
                  label={t('alerts.openSettings')}
                  onPress={() => {
                    void Linking.openSettings().catch(() => undefined);
                  }}
                  variant="ghost"
                  icon="settings"
                />
              </View>
            ) : null}
            <AppText variant="bodySm" color={colors.onSurfaceVariant}>
              {plannedCount === null || plannedCount === 0
                ? t('alerts.plannedNone')
                : t('alerts.plannedCount', { count: plannedCount })}
            </AppText>
            <AppText variant="bodySm" color={colors.onSurfaceVariant}>
              {t('alerts.scheduleNote')}
            </AppText>
            <AppText variant="bodySm" color={colors.onSurfaceVariant}>
              {t('alerts.systemSoundNote')}
            </AppText>
          </Card>

          <View style={{ gap: spacing.xs }}>
            <AppText variant="titleMd" color={colors.onSurface}>
              {t('alerts.perPrayerTitle')}
            </AppText>
            {PRAYER_ALERT_NAMES.map((prayer) => {
              const checked = preferences.alertPrayers.includes(prayer);
              return (
                <Pressable
                  key={prayer}
                  onPress={() => {
                    void handleTogglePrayer(prayer);
                  }}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked }}
                  accessibilityLabel={t(`prayer.${prayer}`)}
                  style={{
                    minHeight: layout.touchMin,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.sm,
                  }}
                  testID={`alert-prayer-${prayer}`}
                >
                  <Icon
                    name={checked ? 'check_circle' : 'radio_button_unchecked'}
                    size={22}
                    color={checked ? colors.primary : colors.outline}
                  />
                  <AppText variant="bodyMd" color={colors.onSurface}>
                    {t(`prayer.${prayer}`)}
                  </AppText>
                </Pressable>
              );
            })}
          </View>

          <View style={{ gap: spacing.xs }}>
            <Button
              label={t('alerts.testButton')}
              onPress={() => {
                void handleTest();
              }}
              variant="outline"
              icon="notifications"
              testID="alerts-test"
            />
            {testSent ? (
              <AppText variant="bodySm" color={colors.secondary} accessibilityLiveRegion="polite">
                {t('alerts.testScheduled')}
              </AppText>
            ) : null}
            <AppText variant="bodySm" color={colors.onSurfaceVariant}>
              {t('alerts.exactAlarmExplanation')}
            </AppText>
          </View>
        </>
      )}
    </Screen>
  );
}
