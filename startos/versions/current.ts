import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.33:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.33: get your board’s approval of draft grants, signed through Documenso or DocuSeal or recorded from elsewhere. Every signer of a Documenso agreement now sees its terms, and the app shows its version.',
    es_ES:
      'StartEquity 0.1.33: obtén la aprobación de la junta directiva para los borradores, firmada en Documenso o DocuSeal o registrada si se dio fuera. Todos los firmantes de un acuerdo en Documenso ven ahora sus condiciones, y la aplicación muestra su versión.',
    de_DE:
      'StartEquity 0.1.33: Hole die Zustimmung des Boards zu Entwürfen ein, unterschrieben über Documenso oder DocuSeal oder anderswo erteilt und hier erfasst. Alle Unterzeichner einer Documenso-Vereinbarung sehen jetzt deren Bedingungen, und die App zeigt ihre Version.',
    pl_PL:
      'StartEquity 0.1.33: uzyskaj zgodę zarządu na wersje robocze, podpisaną w Documenso lub DocuSeal albo zarejestrowaną, jeśli udzielono jej gdzie indziej. Każdy podpisujący umowę w Documenso widzi teraz jej warunki, a aplikacja pokazuje swoją wersję.',
    fr_FR:
      'StartEquity 0.1.33 : obtenez l’approbation du conseil d’administration pour les brouillons, signée via Documenso ou DocuSeal ou enregistrée si elle a été donnée ailleurs. Tous les signataires d’un accord Documenso en voient désormais les conditions, et l’application affiche sa version.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
