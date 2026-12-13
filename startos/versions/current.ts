import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.9:0',
  releaseNotes: {
    en_US:
      "Download the cap table as of any date from Reports, as an Excel workbook or CSV files: the Open Cap Table Coalition's OCX summary, stakeholder, voting and context tabs, a securities ledger for each class and plan, and every transaction. Requires StartOS 0.4.3.",
    es_ES:
      'Descarga la tabla de capitalización a cualquier fecha desde Informes, como libro de Excel o archivos CSV: las pestañas OCX de la Open Cap Table Coalition de resumen, partícipes, votos y contexto, un registro de valores por clase y plan, y todas las transacciones. Requiere StartOS 0.4.3.',
    de_DE:
      'Laden Sie die Cap Table zu einem beliebigen Datum unter Berichte herunter, als Excel-Arbeitsmappe oder CSV-Dateien: die OCX-Registerkarten der Open Cap Table Coalition für Übersicht, Anteilseigner, Stimmrechte und Kontext, ein Wertpapierregister je Gattung und Plan sowie alle Transaktionen. Erfordert StartOS 0.4.3.',
    pl_PL:
      'Pobieraj tabelę kapitalizacji na dowolny dzień w Raportach, jako skoroszyt Excel lub pliki CSV: karty OCX Open Cap Table Coalition z podsumowaniem, udziałowcami, głosami i kontekstem, rejestr papierów wartościowych dla każdej klasy i planu oraz wszystkie transakcje. Wymaga StartOS 0.4.3.',
    fr_FR:
      "Téléchargez la table de capitalisation à n'importe quelle date depuis Rapports, en classeur Excel ou en fichiers CSV : les onglets OCX de l'Open Cap Table Coalition (synthèse, porteurs, votes et contexte), un registre des titres par catégorie et par plan, et toutes les transactions. Nécessite StartOS 0.4.3.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
