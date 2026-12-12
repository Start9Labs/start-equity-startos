import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.6:0',
  releaseNotes: {
    en_US:
      'Attach documents, such as grant agreements, certificates and 83(b) elections, to securities, stakeholders, plans and the company, one at a time or by importing a whole folder. Holders download the documents of their own securities. Download every document at once beside the OCF export. Requires StartOS 0.4.3.',
    es_ES:
      'Adjunta documentos, como acuerdos de concesión, certificados y elecciones 83(b), a valores, partícipes, planes y a la empresa, uno a uno o importando una carpeta entera. Los partícipes descargan los documentos de sus propios valores. Descarga todos los documentos de una vez junto a la exportación OCF. Requiere StartOS 0.4.3.',
    de_DE:
      'Hängen Sie Dokumente wie Zuteilungsverträge, Zertifikate und 83(b)-Erklärungen an Wertpapiere, Anteilseigner, Pläne und das Unternehmen an, einzeln oder durch den Import eines ganzen Ordners. Anteilseigner laden die Dokumente ihrer eigenen Wertpapiere herunter. Laden Sie alle Dokumente auf einmal neben dem OCF-Export herunter. Erfordert StartOS 0.4.3.',
    pl_PL:
      'Dołączaj dokumenty, takie jak umowy przydziału, certyfikaty i wybory 83(b), do papierów wartościowych, udziałowców, planów i spółki, pojedynczo lub importując cały folder. Udziałowcy pobierają dokumenty własnych papierów. Pobierz wszystkie dokumenty naraz obok eksportu OCF. Wymaga StartOS 0.4.3.',
    fr_FR:
      "Joignez des documents, comme les contrats d'attribution, les certificats et les élections 83(b), aux titres, aux porteurs, aux plans et à l'entreprise, un par un ou en important un dossier entier. Les porteurs téléchargent les documents de leurs propres titres. Téléchargez tous les documents d'un coup à côté de l'export OCF. Nécessite StartOS 0.4.3.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
