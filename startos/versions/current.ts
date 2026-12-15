import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.12:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.12: the new logo in the browser tab and beside the name, and single sign-on started from any of its addresses completes at the Primary URL. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.12: el nuevo logotipo en la pestaña del navegador y junto al nombre, y el inicio de sesión único iniciado desde cualquiera de sus direcciones se completa en la URL principal. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.12: das neue Logo im Browser-Tab und neben dem Namen, und Single Sign-On, von einer beliebigen Adresse aus gestartet, wird unter der primären URL abgeschlossen. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.12: nowe logo na karcie przeglądarki i obok nazwy, a logowanie jednokrotne rozpoczęte z dowolnego adresu kończy się pod głównym adresem URL. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.12 : le nouveau logo dans l’onglet du navigateur et à côté du nom, et l’authentification unique lancée depuis n’importe laquelle de ses adresses se termine à l’URL principale. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
