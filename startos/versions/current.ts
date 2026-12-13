import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.10:0',
  releaseNotes: {
    en_US:
      "Opening StartEquity shows the cap table, or a holder's own page, instead of a blank screen. Requires StartOS 0.4.3.",
    es_ES:
      'Al abrir StartEquity se muestra la tabla de capitalización, o la página propia de un partícipe, en lugar de una pantalla en blanco. Requiere StartOS 0.4.3.',
    de_DE:
      'Beim Öffnen von StartEquity erscheint die Cap Table oder die eigene Seite eines Anteilseigners statt eines leeren Bildschirms. Erfordert StartOS 0.4.3.',
    pl_PL:
      'Po otwarciu StartEquity wyświetla się tabela kapitalizacji lub własna strona udziałowca zamiast pustego ekranu. Wymaga StartOS 0.4.3.',
    fr_FR:
      "À l'ouverture, StartEquity affiche la table de capitalisation, ou la page du porteur, au lieu d'un écran vide. Nécessite StartOS 0.4.3.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
