import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.16:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.16: every list can be sorted and the main lists searched; valuations have their own section, with their reports attached; a security names its vesting schedule, unused schedules can be deleted, and portions show their percentage. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.16: todas las listas se pueden ordenar y las principales, buscar; las valoraciones tienen su propia sección, con sus informes adjuntos; cada título indica su calendario de consolidación, los calendarios sin uso se pueden eliminar y las porciones muestran su porcentaje. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.16: Jede Liste lässt sich sortieren und die wichtigsten durchsuchen; Bewertungen haben einen eigenen Bereich mit angehängten Berichten; ein Wertpapier nennt seinen Vesting-Plan, ungenutzte Pläne lassen sich löschen und Anteile zeigen ihren Prozentsatz. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.16: każdą listę można sortować, a główne przeszukiwać; wyceny mają własną sekcję z dołączonymi raportami; papier wartościowy wskazuje swój harmonogram nabywania praw, nieużywane harmonogramy można usuwać, a części pokazują swój procent. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.16 : chaque liste peut être triée et les principales recherchées ; les évaluations ont leur propre section, avec leurs rapports joints ; un titre indique son calendrier d’acquisition, les calendriers inutilisés peuvent être supprimés et les parts affichent leur pourcentage. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
