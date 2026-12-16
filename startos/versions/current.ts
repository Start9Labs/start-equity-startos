import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.18:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.18: long text in lists uses the whole column and table headers line up with their cells; a valuation’s report can be attached when the valuation is added, and the valuations list links to each report. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.18: el texto largo de las listas usa toda la columna y los encabezados de las tablas quedan alineados con sus celdas; el informe de una valoración se puede adjuntar al añadirla, y la lista de valoraciones enlaza cada informe. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.18: Langer Text in Listen nutzt die ganze Spalte, und Tabellenüberschriften stehen bündig über ihren Zellen; der Bericht einer Bewertung lässt sich beim Anlegen anhängen, und die Bewertungsliste verlinkt jeden Bericht. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.18: długi tekst w listach zajmuje całą kolumnę, a nagłówki tabel są wyrównane z komórkami; raport wyceny można dołączyć przy jej dodawaniu, a lista wycen linkuje do każdego raportu. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.18 : le texte long des listes utilise toute la colonne et les en-têtes des tableaux sont alignés sur leurs cellules ; le rapport d’une évaluation peut être joint à sa création, et la liste des évaluations renvoie à chaque rapport. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
