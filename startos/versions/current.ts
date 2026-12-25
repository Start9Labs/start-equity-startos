import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.24:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.24: Configure Agreement Signing now connects the Documenso or DocuSeal on this server with a task on its page, with no API key to copy, and can use one on another server. If a signing service is gone for good, you can disconnect it on the Agreements page while agreements are still open. If you chose a service on this server before, run the new Connect an App task on its page.',
    es_ES:
      'StartEquity 0.1.24: Configurar la firma de acuerdos ahora conecta el Documenso o DocuSeal de este servidor con una tarea en su página, sin copiar ninguna clave de API, y puede usar uno en otro servidor. Si un servicio de firma ha desaparecido para siempre, puedes desconectarlo en la página Agreements aunque queden acuerdos abiertos. Si ya habías elegido un servicio de este servidor, ejecuta la nueva tarea Conectar una aplicación en su página.',
    de_DE:
      'StartEquity 0.1.24: „Unterzeichnung von Vereinbarungen einrichten“ verbindet Documenso oder DocuSeal auf diesem Server jetzt über eine Aufgabe auf dessen Seite, ohne API-Schlüssel zum Kopieren, und kann einen Dienst auf einem anderen Server verwenden. Ist ein Signaturdienst endgültig weg, kannst du ihn auf der Seite „Agreements“ trennen, auch wenn noch Vereinbarungen offen sind. Hattest du schon einen Dienst auf diesem Server gewählt, führe auf dessen Seite die neue Aufgabe „App verbinden“ aus.',
    pl_PL:
      'StartEquity 0.1.24: „Skonfiguruj podpisywanie umów” łączy teraz Documenso lub DocuSeal na tym serwerze przez zadanie na jego stronie, bez kopiowania klucza API, i może używać usługi na innym serwerze. Jeśli usługa podpisywania zniknęła na dobre, możesz ją odłączyć na stronie Agreements, nawet gdy są otwarte umowy. Jeśli wcześniej wybrano usługę na tym serwerze, uruchom nowe zadanie „Połącz aplikację” na jej stronie.',
    fr_FR:
      'StartEquity 0.1.24 : « Configurer la signature des accords » connecte désormais le Documenso ou le DocuSeal de ce serveur par une tâche sur sa page, sans clé API à copier, et peut en utiliser un sur un autre serveur. Si un service de signature a définitivement disparu, vous pouvez le déconnecter sur la page Agreements même si des accords sont encore ouverts. Si vous aviez déjà choisi un service de ce serveur, exécutez la nouvelle tâche « Connecter une application » sur sa page.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
