import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.2.10:3',
  releaseNotes: {
    en_US: 'Maintenance release with no changes to Maloja itself.',
    es_ES: 'Versión de mantenimiento sin cambios en Maloja.',
    de_DE: 'Wartungsversion ohne Änderungen an Maloja selbst.',
    pl_PL: 'Wydanie konserwacyjne bez zmian w samej Maloji.',
    fr_FR: 'Version de maintenance sans changement pour Maloja.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
