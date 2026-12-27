import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.31:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.31: pages open much faster on a slow connection, and every page and action shows when it is still working.',
    es_ES:
      'StartEquity 0.1.31: las páginas se abren mucho más rápido con una conexión lenta, y cada página y acción muestra cuándo sigue en curso.',
    de_DE:
      'StartEquity 0.1.31: Seiten öffnen sich bei langsamer Verbindung deutlich schneller, und jede Seite und Aktion zeigt an, wenn sie noch läuft.',
    pl_PL:
      'StartEquity 0.1.31: strony otwierają się znacznie szybciej przy wolnym połączeniu, a każda strona i czynność pokazuje, że jeszcze trwa.',
    fr_FR:
      'StartEquity 0.1.31 : les pages s’ouvrent bien plus vite avec une connexion lente, et chaque page et action indique quand elle est encore en cours.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
