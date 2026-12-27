import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.32:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.32: install StartEquity as an app from your browser. An open tab offers to reload when a new version is ready, and the button you click shows its progress.',
    es_ES:
      'StartEquity 0.1.32: instala StartEquity como aplicación desde el navegador. Una pestaña abierta ofrece recargarse cuando hay una versión nueva, y el botón que pulsas muestra su progreso.',
    de_DE:
      'StartEquity 0.1.32: Installiere StartEquity über den Browser als App. Ein offener Tab bietet an, neu zu laden, sobald eine neue Version bereit ist, und die angeklickte Schaltfläche zeigt ihren Fortschritt.',
    pl_PL:
      'StartEquity 0.1.32: zainstaluj StartEquity jako aplikację z przeglądarki. Otwarta karta proponuje ponowne wczytanie, gdy nowa wersja jest gotowa, a kliknięty przycisk pokazuje postęp.',
    fr_FR:
      'StartEquity 0.1.32 : installez StartEquity comme application depuis votre navigateur. Un onglet ouvert propose de recharger dès qu’une nouvelle version est prête, et le bouton cliqué affiche sa progression.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
