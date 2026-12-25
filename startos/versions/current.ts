import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.23:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.23: holders can sign an agreement to accept a security, through the Documenso or DocuSeal on this server. Make your agreements as templates there, run the new Configure Agreement Signing action, then connect the service on StartEquity’s Agreements page. The signed PDF is attached to the security.',
    es_ES:
      'StartEquity 0.1.23: los titulares pueden firmar un acuerdo para aceptar un título, con el Documenso o DocuSeal de este servidor. Crea allí tus acuerdos como plantillas, ejecuta la nueva acción Configurar la firma de acuerdos y conecta el servicio en la página Agreements de StartEquity. El PDF firmado se adjunta al título.',
    de_DE:
      'StartEquity 0.1.23: Inhaber können eine Vereinbarung unterschreiben, um ein Wertpapier anzunehmen, über Documenso oder DocuSeal auf diesem Server. Lege deine Vereinbarungen dort als Vorlagen an, führe die neue Aktion „Unterzeichnung von Vereinbarungen einrichten“ aus und verbinde den Dienst auf der Seite „Agreements“ von StartEquity. Das unterschriebene PDF wird dem Wertpapier beigefügt.',
    pl_PL:
      'StartEquity 0.1.23: posiadacze mogą podpisać umowę, aby przyjąć papier wartościowy, przez Documenso lub DocuSeal na tym serwerze. Utwórz tam umowy jako szablony, uruchom nową akcję „Skonfiguruj podpisywanie umów”, a następnie połącz usługę na stronie Agreements w StartEquity. Podpisany PDF jest dołączany do papieru wartościowego.',
    fr_FR:
      'StartEquity 0.1.23 : les détenteurs peuvent signer un accord pour accepter un titre, avec le Documenso ou le DocuSeal de ce serveur. Créez-y vos accords comme modèles, exécutez la nouvelle action « Configurer la signature des accords », puis connectez le service sur la page Agreements de StartEquity. Le PDF signé est joint au titre.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
