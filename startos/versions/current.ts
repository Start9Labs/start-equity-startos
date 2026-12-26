import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.29:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.29: when a change to a security no longer matches its signed agreement, StartEquity shows what differs and can send an amendment to sign. Make its template with a text field named “Changes”. The company’s details have their own page: Company → Details.',
    es_ES:
      'StartEquity 0.1.29: cuando un cambio en un título ya no coincide con su acuerdo firmado, StartEquity muestra qué difiere y puede enviar una modificación para firmar. Crea su plantilla con un campo de texto llamado «Changes». Los datos de la empresa tienen su propia página: Company → Details.',
    de_DE:
      'StartEquity 0.1.29: Wenn ein geändertes Wertpapier nicht mehr seiner unterzeichneten Vereinbarung entspricht, zeigt StartEquity die Unterschiede und kann einen Nachtrag zur Unterschrift senden. Lege dessen Vorlage mit einem Textfeld namens „Changes“ an. Die Unternehmensdaten haben eine eigene Seite: Company → Details.',
    pl_PL:
      'StartEquity 0.1.29: gdy zmieniony papier wartościowy przestaje odpowiadać podpisanej umowie, StartEquity pokazuje różnice i może wysłać aneks do podpisu. Utwórz jego szablon z polem tekstowym o nazwie „Changes”. Dane firmy mają własną stronę: Company → Details.',
    fr_FR:
      'StartEquity 0.1.29 : lorsqu’un titre modifié ne correspond plus à son accord signé, StartEquity montre les différences et peut envoyer un avenant à signer. Créez son modèle avec un champ de texte nommé « Changes ». Les informations de l’entreprise ont leur propre page : Company → Details.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
