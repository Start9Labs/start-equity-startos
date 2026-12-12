import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.5:0',
  releaseNotes: {
    en_US:
      'Correct an issued security in place from its page, giving a reason and an optional note; the security shows each change with its before and after. Admins see every change people make, from imports to invitations, under Activity. Requires StartOS 0.4.3.',
    es_ES:
      'Corrige un valor emitido desde su página, indicando un motivo y una nota opcional; el valor muestra cada cambio con su valor anterior y posterior. Los administradores ven todos los cambios, desde importaciones hasta invitaciones, en Actividad. Requiere StartOS 0.4.3.',
    de_DE:
      'Korrigieren Sie ein ausgegebenes Wertpapier direkt auf seiner Seite, mit einem Grund und einer optionalen Notiz; das Wertpapier zeigt jede Änderung mit vorherigem und neuem Wert. Admins sehen unter Aktivität jede Änderung, von Importen bis zu Einladungen. Erfordert StartOS 0.4.3.',
    pl_PL:
      'Poprawiaj wydany papier wartościowy bezpośrednio na jego stronie, podając powód i opcjonalną notatkę; papier pokazuje każdą zmianę z wartością przed i po. Administratorzy widzą wszystkie zmiany, od importów po zaproszenia, w zakładce Aktywność. Wymaga StartOS 0.4.3.',
    fr_FR:
      'Corrigez un titre émis directement depuis sa page, en indiquant un motif et une note facultative ; le titre affiche chaque modification avec sa valeur avant et après. Les administrateurs voient toutes les modifications, des imports aux invitations, dans Activité. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
