import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.26:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.26: put templates in a folder named “StartEquity” in DocuSeal or Documenso, and only those are offered. The Agreements page no longer shows Start over; if a signing service can’t be reached while agreements are open, it offers Give up open agreements instead.',
    es_ES:
      'StartEquity 0.1.26: pon plantillas en una carpeta llamada «StartEquity» en DocuSeal o Documenso y solo se ofrecerán esas. La página Agreements ya no muestra Start over; si no se puede acceder a un servicio de firma con acuerdos abiertos, ofrece Give up open agreements en su lugar.',
    de_DE:
      'StartEquity 0.1.26: Lege Vorlagen in DocuSeal oder Documenso in einen Ordner namens „StartEquity“, dann werden nur diese angeboten. Die Seite „Agreements“ zeigt „Start over“ nicht mehr an; ist ein Signaturdienst bei offenen Vereinbarungen nicht erreichbar, bietet sie stattdessen „Give up open agreements“ an.',
    pl_PL:
      'StartEquity 0.1.26: umieść szablony w folderze o nazwie „StartEquity” w DocuSeal lub Documenso, a tylko one będą proponowane. Strona Agreements nie pokazuje już Start over; gdy usługa podpisywania jest niedostępna, a umowy są otwarte, proponuje Give up open agreements.',
    fr_FR:
      'StartEquity 0.1.26 : placez des modèles dans un dossier nommé « StartEquity » dans DocuSeal ou Documenso, et seuls ceux-ci seront proposés. La page Agreements n’affiche plus Start over ; si un service de signature est injoignable alors que des accords sont ouverts, elle propose Give up open agreements.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
