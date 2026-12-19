import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.21:1',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.21: invitations name your company and say what the role can do, and an admin or viewer can be linked to their own stakeholder when invited; documents attach to splits, authorized-share, conversion-ratio and reserve changes, listed in a History on each class and plan page, and to a closed round, whose investors see them on their securities. Configure Single Sign-On can use the Pocket ID on this server: StartEquity registers itself with it. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.21: las invitaciones nombran a su empresa y explican lo que permite el rol, y un administrador o lector puede vincularse a su propio accionista al ser invitado; los documentos se adjuntan a divisiones, cambios de acciones autorizadas, de ratio de conversión y de reserva, listados en un Historial en la página de cada clase y plan, y a una ronda cerrada, cuyos inversores los ven en sus valores. Configurar inicio de sesión único puede usar el Pocket ID de este servidor: StartEquity se registra solo en él. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.21: Einladungen nennen Ihr Unternehmen und sagen, was die Rolle darf, und ein Admin oder Betrachter kann bei der Einladung mit seinem eigenen Anteilseigner verknüpft werden; Dokumente lassen sich an Splits, Änderungen des genehmigten Kapitals, des Umwandlungsverhältnisses und der Reserve anhängen, aufgeführt in einem Verlauf auf jeder Klassen- und Planseite, sowie an eine abgeschlossene Runde, deren Investoren sie bei ihren Wertpapieren sehen. „Single Sign-On einrichten“ kann das Pocket ID auf diesem Server verwenden: StartEquity registriert sich dort selbst. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.21: zaproszenia podają nazwę firmy i to, co umożliwia rola, a administratora lub przeglądającego można przy zaproszeniu powiązać z jego własnym udziałowcem; dokumenty można dołączać do podziałów, zmian akcji autoryzowanych, współczynnika konwersji i rezerwy, wymienionych w Historii na stronie każdej klasy i planu, oraz do zamkniętej rundy, której inwestorzy widzą je przy swoich papierach wartościowych. „Skonfiguruj logowanie jednokrotne” może używać Pocket ID na tym serwerze: StartEquity samo się w nim rejestruje. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.21 : les invitations nomment votre entreprise et indiquent ce que permet le rôle, et un administrateur ou lecteur peut être lié à son propre actionnaire dès l’invitation ; des documents se joignent aux divisions, aux changements d’actions autorisées, de ratio de conversion et de réserve, listés dans un Historique sur la page de chaque classe et plan, et à un tour clos, dont les investisseurs les voient sur leurs titres. « Configurer l’authentification unique » peut utiliser le Pocket ID de ce serveur : StartEquity s’y enregistre lui-même. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
