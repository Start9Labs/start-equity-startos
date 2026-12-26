import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.28:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.28: set when vesting starts on a stock or equity award draft, on or before its issue date. Agreements can show it: name a template’s text field “Vesting start date”.',
    es_ES:
      'StartEquity 0.1.28: indica cuándo empieza el devengo en un borrador de acciones o de compensación en capital, en su fecha de emisión o antes. Los acuerdos pueden mostrarlo: llama «Vesting start date» a un campo de texto de la plantilla.',
    de_DE:
      'StartEquity 0.1.28: Lege bei einem Entwurf für Aktien oder eine Beteiligungsvergütung fest, wann das Vesting beginnt, spätestens am Ausgabedatum. Vereinbarungen können das Datum anzeigen: Nenne ein Textfeld der Vorlage „Vesting start date“.',
    pl_PL:
      'StartEquity 0.1.28: w wersji roboczej akcji lub nagrody kapitałowej można ustawić początek nabywania uprawnień, nie późniejszy niż data emisji. Umowy mogą go pokazywać: nazwij pole tekstowe szablonu „Vesting start date”.',
    fr_FR:
      'StartEquity 0.1.28 : indiquez quand commence l’acquisition des droits sur un brouillon d’actions ou d’attribution en capital, au plus tard à sa date d’émission. Les accords peuvent l’afficher : nommez un champ de texte du modèle « Vesting start date ».',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
