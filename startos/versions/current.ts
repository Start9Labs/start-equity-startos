import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.2:0',
  releaseNotes: {
    en_US:
      'Export the cap table as an Open Cap Format package from the download button in the header, and import one to start a new install. After an import, the cap table opens at the date the import showed.',
    es_ES:
      'Exporta la tabla de capitalización como paquete Open Cap Format desde el botón de descarga de la cabecera, e importa uno para empezar una instalación nueva. Tras una importación, la tabla se abre en la fecha que mostró la importación.',
    de_DE:
      'Exportieren Sie die Cap Table über die Download-Schaltfläche in der Kopfzeile als Open-Cap-Format-Paket, und importieren Sie eines, um eine neue Installation zu beginnen. Nach einem Import öffnet sich die Cap Table zu dem Datum, das der Import anzeigte.',
    pl_PL:
      'Eksportuj tabelę kapitalizacji jako pakiet Open Cap Format przyciskiem pobierania w nagłówku i importuj taki pakiet, aby zacząć nową instalację. Po imporcie tabela otwiera się na dacie, którą pokazał import.',
    fr_FR:
      "Exportez la table de capitalisation en paquet Open Cap Format depuis le bouton de téléchargement de l'en-tête, et importez-en un pour démarrer une nouvelle installation. Après un import, la table s'ouvre à la date affichée par l'import.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
