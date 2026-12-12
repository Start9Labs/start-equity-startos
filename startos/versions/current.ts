import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.4:0',
  releaseNotes: {
    en_US:
      'Draft stock, equity awards, SAFEs and warrants, then issue them to the cap table. Holders accept their securities when they sign in; admins can record an acceptance made outside StartEquity on the date it happened, or retract a security nobody has accepted yet. Importing from Pulley can record every security as accepted on its issue date. Requires StartOS 0.4.3.',
    es_ES:
      'Prepara borradores de acciones, adjudicaciones de capital, SAFE y warrants, y emítelos en la tabla de capitalización. Los partícipes aceptan sus valores al iniciar sesión; los administradores pueden registrar una aceptación hecha fuera de StartEquity en la fecha en que ocurrió, o retirar un valor que nadie ha aceptado todavía. Al importar desde Pulley se puede registrar cada valor como aceptado en su fecha de emisión. Requiere StartOS 0.4.3.',
    de_DE:
      'Erstellen Sie Entwürfe für Aktien, Beteiligungszusagen, SAFEs und Warrants und geben Sie sie in die Cap Table aus. Anteilseigner nehmen ihre Wertpapiere nach der Anmeldung an; Admins können eine außerhalb von StartEquity erfolgte Annahme mit ihrem tatsächlichen Datum erfassen oder ein noch nicht angenommenes Wertpapier zurückziehen. Beim Import aus Pulley lässt sich jedes Wertpapier als zum Ausgabedatum angenommen erfassen. Erfordert StartOS 0.4.3.',
    pl_PL:
      'Przygotowuj projekty akcji, przydziałów kapitałowych, SAFE i warrantów, a potem wydawaj je do tabeli kapitalizacji. Udziałowcy akceptują swoje papiery po zalogowaniu; administratorzy mogą zapisać akceptację dokonaną poza StartEquity z jej rzeczywistą datą albo wycofać papier, którego nikt jeszcze nie zaakceptował. Import z Pulley może zapisać każdy papier jako zaakceptowany w dniu emisji. Wymaga StartOS 0.4.3.',
    fr_FR:
      "Préparez des brouillons d'actions, d'attributions, de SAFE et de bons de souscription, puis émettez-les dans la table de capitalisation. Les porteurs acceptent leurs titres en se connectant ; les administrateurs peuvent enregistrer une acceptation faite hors de StartEquity à sa date réelle, ou retirer un titre que personne n'a encore accepté. Un import depuis Pulley peut enregistrer chaque titre comme accepté à sa date d'émission. Nécessite StartOS 0.4.3.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
