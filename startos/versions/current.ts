import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.13:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.13: options can be exercised before they vest when the grant allows it, terminating a stakeholder stops their vesting, the company’s total authorized shares can be changed, and Open Cap Format 1.2.1. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.13: las opciones pueden ejercerse antes de consolidarse cuando la concesión lo permite, dar de baja a un accionista detiene su consolidación, se puede cambiar el total de acciones autorizadas de la empresa, y Open Cap Format 1.2.1. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.13: Optionen können vor dem Vesting ausgeübt werden, wenn die Zuteilung es erlaubt, das Ausscheiden eines Stakeholders beendet sein Vesting, die insgesamt genehmigten Aktien des Unternehmens lassen sich ändern, und Open Cap Format 1.2.1. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.13: opcje można wykonać przed nabyciem praw, gdy pozwala na to przydział, rozwiązanie współpracy z udziałowcem zatrzymuje nabywanie jego praw, można zmienić łączną liczbę autoryzowanych akcji spółki, oraz Open Cap Format 1.2.1. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.13 : les options peuvent être exercées avant leur acquisition lorsque l’attribution le permet, la fin de la relation avec un actionnaire arrête son acquisition, le total des actions autorisées de la société peut être modifié, et Open Cap Format 1.2.1. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
