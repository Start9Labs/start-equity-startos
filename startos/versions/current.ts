import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.7:0',
  releaseNotes: {
    en_US:
      'Record every kind of transaction from the app: transfers, cancellations, repurchases, conversions and vesting events on a security, and reverse a cancellation or repurchase. Record stock splits and changes to authorized shares, conversion ratios and plan reserves. Add and edit the company, stakeholders, stock classes, plans, vesting terms and valuations. Requires StartOS 0.4.3.',
    es_ES:
      'Registra cualquier tipo de transacción desde la aplicación: transferencias, cancelaciones, recompras, conversiones y eventos de consolidación de un valor, y revierte una cancelación o recompra. Registra desdoblamientos de acciones y cambios en las acciones autorizadas, las ratios de conversión y las reservas de los planes. Añade y edita la empresa, los partícipes, las clases de acciones, los planes, los calendarios de consolidación y las valoraciones. Requiere StartOS 0.4.3.',
    de_DE:
      'Erfassen Sie jede Art von Transaktion in der App: Übertragungen, Stornierungen, Rückkäufe, Umwandlungen und Vesting-Ereignisse eines Wertpapiers, und machen Sie eine Stornierung oder einen Rückkauf rückgängig. Erfassen Sie Aktiensplits und Änderungen an genehmigten Aktien, Umwandlungsverhältnissen und Planreserven. Legen Sie das Unternehmen, Anteilseigner, Aktiengattungen, Pläne, Vesting-Bedingungen und Bewertungen an und bearbeiten Sie sie. Erfordert StartOS 0.4.3.',
    pl_PL:
      'Rejestruj w aplikacji każdy rodzaj transakcji: przeniesienia, anulowania, odkupy, konwersje i zdarzenia nabywania uprawnień dla papieru wartościowego, a także cofaj anulowanie lub odkup. Rejestruj podziały akcji oraz zmiany liczby akcji autoryzowanych, współczynników konwersji i rezerw planów. Dodawaj i edytuj spółkę, udziałowców, klasy akcji, plany, warunki nabywania uprawnień i wyceny. Wymaga StartOS 0.4.3.',
    fr_FR:
      "Enregistrez tout type de transaction depuis l'application : cessions, annulations, rachats, conversions et événements d'acquisition d'un titre, et annulez une annulation ou un rachat. Enregistrez les divisions d'actions et les changements d'actions autorisées, de ratios de conversion et de réserves de plans. Ajoutez et modifiez l'entreprise, les porteurs, les catégories d'actions, les plans, les calendriers d'acquisition et les évaluations. Nécessite StartOS 0.4.3.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
