import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.26:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.26: put templates in a folder named “StartEquity” in DocuSeal or Documenso, and only those are offered. For a signing service managed by the server, the Agreements page replaces Start over with Give up open agreements, shown only when an open agreement has failed.',
    es_ES:
      'StartEquity 0.1.26: pon plantillas en una carpeta llamada «StartEquity» en DocuSeal o Documenso y solo se ofrecerán esas. Para un servicio de firma gestionado por el servidor, la página Agreements sustituye Start over por Give up open agreements, que solo aparece si ha fallado un acuerdo abierto.',
    de_DE:
      'StartEquity 0.1.26: Lege Vorlagen in DocuSeal oder Documenso in einen Ordner namens „StartEquity“, dann werden nur diese angeboten. Bei einem vom Server verwalteten Signaturdienst ersetzt die Seite „Agreements“ die Aktion „Start over“ durch „Give up open agreements“. Sie erscheint nur, wenn bei einer offenen Vereinbarung ein Fehler aufgetreten ist.',
    pl_PL:
      'StartEquity 0.1.26: umieść szablony w folderze o nazwie „StartEquity” w DocuSeal lub Documenso, a tylko one będą proponowane. W przypadku usługi podpisywania zarządzanej przez serwer na stronie Agreements opcję Start over zastępuje Give up open agreements. Pojawia się ona tylko wtedy, gdy wystąpił błąd dotyczący otwartej umowy.',
    fr_FR:
      'StartEquity 0.1.26 : placez des modèles dans un dossier nommé « StartEquity » dans DocuSeal ou Documenso, et seuls ceux-ci seront proposés. Pour un service de signature géré par le serveur, la page Agreements remplace Start over par Give up open agreements, qui ne s’affiche que si un accord ouvert a rencontré une erreur.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
