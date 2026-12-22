import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';

import {
  createDefaultPrayerPreferences,
  loadPrayerPreferences,
  savePrayerPreferences,
  type PrayerCity,
  type PrayerPreferences,
} from '@/storage/prayer';
import type { PrayerMadhabName, PrayerMethodName } from '../../config/stations/types';

import {
  computePrayerTimes,
  toDateKey,
  type PrayerAlertName,
  type PrayerDateMap,
} from './prayerTimes';

export interface PrayerContextValue {
  preferences: PrayerPreferences;
  hydrated: boolean;
  storageError: boolean;
  /** Horaires du jour pour la ville choisie, ou `null` (pas de ville / calcul impossible). */
  todayTimes: PrayerDateMap | null;
  calculationError: boolean;
  setCity: (city: PrayerCity | null) => Promise<boolean>;
  setMethod: (method: PrayerMethodName) => Promise<boolean>;
  setMadhab: (madhab: PrayerMadhabName) => Promise<boolean>;
  setAlertsEnabled: (enabled: boolean) => Promise<boolean>;
  toggleAlertPrayer: (prayer: PrayerAlertName) => Promise<boolean>;
}

const PrayerContext = createContext<PrayerContextValue | null>(null);

/** Préférences de prière (ville, méthode, madhab, alertes) + horaires du jour calculés localement. */
export function PrayerProvider({ children }: PropsWithChildren) {
  const [preferences, setPreferences] = useState<PrayerPreferences>(createDefaultPrayerPreferences);
  const [hydrated, setHydrated] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const preferencesRef = useRef<PrayerPreferences>(preferences);

  useEffect(() => {
    let cancelled = false;
    void loadPrayerPreferences()
      .then((loaded) => {
        if (cancelled) return;
        preferencesRef.current = loaded;
        setPreferences(loaded);
      })
      .catch(() => {
        if (!cancelled) setStorageError(true);
      })
      .finally(() => {
        if (!cancelled) setHydrated(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const update = useCallback(async (patch: Partial<PrayerPreferences>): Promise<boolean> => {
    const next = { ...preferencesRef.current, ...patch };
    try {
      await savePrayerPreferences(next);
    } catch {
      setStorageError(true);
      return false;
    }
    preferencesRef.current = next;
    setPreferences(next);
    setStorageError(false);
    return true;
  }, []);

  const setCity = useCallback((city: PrayerCity | null) => update({ city }), [update]);
  const setMethod = useCallback(
    (method: PrayerMethodName) => update({ method }),
    [update],
  );
  const setMadhab = useCallback(
    (madhab: PrayerMadhabName) => update({ madhab }),
    [update],
  );
  const setAlertsEnabled = useCallback(
    (alertsEnabled: boolean) => update({ alertsEnabled }),
    [update],
  );
  const toggleAlertPrayer = useCallback(
    (prayer: PrayerAlertName) => {
      const current = preferencesRef.current.alertPrayers;
      const alertPrayers = current.includes(prayer)
        ? current.filter((item) => item !== prayer)
        : [...current, prayer];
      return update({ alertPrayers });
    },
    [update],
  );

  const dateKey = toDateKey(new Date());
  const todayTimes = useMemo<PrayerDateMap | null>(() => {
    if (!preferences.city) return null;
    try {
      return computePrayerTimes(preferences.city, new Date(`${dateKey}T12:00:00`), {
        method: preferences.method,
        madhab: preferences.madhab,
      });
    } catch {
      return null;
    }
  }, [preferences.city, preferences.method, preferences.madhab, dateKey]);

  const calculationError = preferences.city !== null && todayTimes === null;

  const value = useMemo<PrayerContextValue>(
    () => ({
      preferences,
      hydrated,
      storageError,
      todayTimes,
      calculationError,
      setCity,
      setMethod,
      setMadhab,
      setAlertsEnabled,
      toggleAlertPrayer,
    }),
    [
      preferences,
      hydrated,
      storageError,
      todayTimes,
      calculationError,
      setCity,
      setMethod,
      setMadhab,
      setAlertsEnabled,
      toggleAlertPrayer,
    ],
  );

  return <PrayerContext.Provider value={value}>{children}</PrayerContext.Provider>;
}

export function usePrayer(): PrayerContextValue {
  const value = useContext(PrayerContext);
  if (value === null) throw new Error('usePrayer doit être utilisé dans <PrayerProvider>.');
  return value;
}
