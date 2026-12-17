import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.19:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.19: each plan and stock class has its own page with its terms and documents, such as the plan document or charter; a document can be attached to a single transaction in a security’s history; edit forms show a value they refuse under its field. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.19: cada plan y cada clase de acciones tiene su propia página con sus términos y documentos, como el documento del plan o los estatutos; se puede adjuntar un documento a una sola transacción del historial de un valor; los formularios de edición muestran bajo cada campo el valor que rechazan. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.19: Jeder Plan und jede Aktiengattung hat eine eigene Seite mit ihren Bedingungen und Dokumenten, etwa dem Plandokument oder der Satzung; ein Dokument lässt sich einer einzelnen Transaktion im Verlauf eines Wertpapiers anhängen; Bearbeitungsformulare zeigen einen abgelehnten Wert unter seinem Feld an. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.19: każdy plan i każda klasa akcji ma własną stronę z warunkami i dokumentami, takimi jak dokument planu lub statut; dokument można dołączyć do pojedynczej transakcji w historii papieru wartościowego; formularze edycji pokazują odrzuconą wartość pod jej polem. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.19 : chaque plan et chaque catégorie d’actions a sa propre page avec ses conditions et ses documents, comme le document du plan ou les statuts ; un document peut être joint à une seule transaction de l’historique d’un titre ; les formulaires de modification affichent sous son champ une valeur refusée. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
