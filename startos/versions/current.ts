import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.30:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.30: open a stakeholder’s page and choose View as holder to see StartEquity as they do. Holders are told of an amendment waiting for their signature.',
    es_ES:
      'StartEquity 0.1.30: abre la página de un titular y elige View as holder para ver StartEquity como la ve esa persona. Se avisa a los titulares cuando una modificación espera su firma.',
    de_DE:
      'StartEquity 0.1.30: Öffne die Seite eines Beteiligten und wähle View as holder, um StartEquity aus dessen Sicht zu sehen. Inhaber werden auf einen Nachtrag hingewiesen, der auf ihre Unterschrift wartet.',
    pl_PL:
      'StartEquity 0.1.30: otwórz stronę posiadacza i wybierz View as holder, aby zobaczyć StartEquity tak, jak on. Posiadacze widzą, że aneks czeka na ich podpis.',
    fr_FR:
      'StartEquity 0.1.30 : ouvrez la page d’un détenteur et choisissez View as holder pour voir StartEquity comme lui. Les détenteurs sont avertis lorsqu’un avenant attend leur signature.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
