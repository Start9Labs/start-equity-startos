import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.15:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.15: vesting schedules are built from parts, such as an upfront portion, a cliff, and monthly, quarterly or yearly installments, and each schedule describes itself; card headers line up. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.15: los calendarios de consolidación se construyen por partes, como una porción inicial, un periodo de carencia y cuotas mensuales, trimestrales o anuales, y cada calendario se describe a sí mismo; los encabezados de las tarjetas quedan alineados. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.15: Vesting-Pläne werden aus Teilen aufgebaut, etwa einem Anteil zu Beginn, einem Cliff und monatlichen, vierteljährlichen oder jährlichen Raten, und jeder Plan beschreibt sich selbst; Kartenüberschriften sind ausgerichtet. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.15: harmonogramy nabywania praw składają się z części, takich jak część na start, okres karencji oraz raty miesięczne, kwartalne lub roczne, a każdy harmonogram sam się opisuje; nagłówki kart są wyrównane. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.15 : les calendriers d’acquisition se composent de parties, comme une part initiale, une période de carence et des versements mensuels, trimestriels ou annuels, et chaque calendrier se décrit lui-même ; les en-têtes des cartes sont alignés. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
