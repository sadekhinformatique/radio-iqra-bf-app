// Mocks officiels AsyncStorage et safe-area-context pour Jest.
jest.mock('@react-native-async-storage/async-storage', () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('react-native-safe-area-context', () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require('react-native-safe-area-context/jest/mock').default,
);

// Modules natifs audio/réseau remplacés par des doubles contrôlables (aucun natif en Jest).
jest.mock('expo-audio', () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require('./__tests__/fakes/expo-audio'),
);
jest.mock('expo-network', () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require('./__tests__/fakes/expo-network'),
);

// Aucun test ne touche le vrai réseau : l'API renvoie la preuve réelle enregistrée.
// Les tests de la couche API remplacent cette fonction par leurs propres scénarios.
global.fetch = jest.fn(async () => ({
  ok: true,
  status: 200,
  json: async () =>
    require('./docs/evidence/nowplaying-524.json'),
})) as unknown as typeof fetch;
