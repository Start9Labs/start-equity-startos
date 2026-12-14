import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.10:1',
  releaseNotes: {
    en_US: 'A new icon. Requires StartOS 0.4.3.',
    es_ES: 'Un icono nuevo. Requiere StartOS 0.4.3.',
    de_DE: 'Ein neues Symbol. Erfordert StartOS 0.4.3.',
    pl_PL: 'Nowa ikona. Wymaga StartOS 0.4.3.',
    fr_FR: 'Une nouvelle icône. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
