import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.17:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.17: vesting schedules have their own page; the securities list shows each security’s type and plan in separate columns; long text in lists is capped in width. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.17: los calendarios de consolidación tienen su propia página; la lista de títulos muestra el tipo y el plan de cada título en columnas separadas; el texto largo de las listas tiene un ancho limitado. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.17: Vesting-Pläne haben eine eigene Seite; die Wertpapierliste zeigt Art und Plan jedes Wertpapiers in getrennten Spalten; langer Text in Listen ist in der Breite begrenzt. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.17: harmonogramy nabywania praw mają własną stronę; lista papierów wartościowych pokazuje typ i plan każdego z nich w osobnych kolumnach; długi tekst w listach ma ograniczoną szerokość. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.17 : les calendriers d’acquisition ont leur propre page ; la liste des titres affiche le type et le plan de chaque titre dans des colonnes distinctes ; le texte long des listes a une largeur limitée. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
