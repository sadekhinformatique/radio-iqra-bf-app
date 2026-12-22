import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';

import { useSettings } from '@/settings/SettingsProvider';
import { AppTabBar } from '@/ui';

/** Onglet d'ancrage des tabs (route Direct) — API `anchor` d'Expo Router 58. */
export const unstable_settings = { anchor: 'direct' };

/**
 * Navigation principale : 5 onglets (Direct, Émissions, Prière, Qibla, Plus)
 * avec barre personnalisée de 64 px. Garde d'onboarding : sans Bienvenue terminée,
 * toute arrivée dans les onglets renvoie vers /bienvenue.
 */
export default function TabsLayout() {
  const { settings, hydrated } = useSettings();

  if (!hydrated) return null;
  if (!settings.onboardingSeen) return <Redirect href="/bienvenue" />;

  return (
    <Tabs
      backBehavior="initialRoute"
      tabBar={(props) => <AppTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="direct" options={{ title: 'Direct' }} />
      <Tabs.Screen name="emissions" options={{ title: 'Émissions' }} />
      <Tabs.Screen name="priere" options={{ title: 'Prière' }} />
      <Tabs.Screen name="qibla" options={{ title: 'Qibla' }} />
      <Tabs.Screen name="plus" options={{ title: 'Plus' }} />
    </Tabs>
  );
}
