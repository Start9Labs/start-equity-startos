import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.20:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.20: Modify changes an issued option’s exercise windows with an effective date, records when an extension ends ISO treatment and caps in-the-money extensions; issuing or changing an ISO checks its price against fair market value and the 10% owner rules; detail pages show every term in one grouped card; form errors appear under their fields; selects use the phone’s own picker. Import from Pulley is removed. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.20: Modificar cambia los plazos de ejercicio de una opción emitida con una fecha de efecto, registra cuándo una prórroga pone fin al trato de ISO y limita las prórrogas de opciones con valor intrínseco; al emitir o cambiar una ISO se comprueba su precio frente al valor razonable de mercado y las reglas del titular de más del 10 %; las páginas de detalle muestran todos los términos en una tarjeta agrupada; los errores aparecen bajo su campo; los selectores usan el selector del teléfono. Se elimina la importación desde Pulley. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.20: Ändern passt die Ausübungsfristen einer ausgegebenen Option mit einem Wirksamkeitsdatum an, hält fest, wann eine Verlängerung die ISO-Behandlung beendet, und begrenzt Verlängerungen von Optionen im Geld; beim Ausgeben oder Ändern einer ISO werden der Preis gegen den Marktwert und die Regeln für Inhaber von mehr als 10 % geprüft; Detailseiten zeigen alle Bedingungen in einer gegliederten Karte; Fehler stehen unter ihrem Feld; Auswahlfelder nutzen auf dem Telefon dessen eigene Auswahl. Der Import aus Pulley entfällt. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.20: Modyfikacja zmienia okresy wykonania wydanej opcji z datą wejścia w życie, zapisuje, kiedy przedłużenie kończy traktowanie jako ISO, i ogranicza przedłużenia opcji w pieniądzu; wydanie lub zmiana ISO sprawdza cenę względem wartości godziwej i zasad dla posiadaczy ponad 10%; strony szczegółów pokazują wszystkie warunki na jednej pogrupowanej karcie; błędy pojawiają się pod polami; listy wyboru używają wyboru telefonu. Usunięto import z Pulley. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.20 : Modifier change les délais d’exercice d’une option émise avec une date d’effet, enregistre quand une prolongation met fin au traitement ISO et plafonne les prolongations d’options dans la monnaie ; émettre ou modifier une ISO vérifie son prix par rapport à la juste valeur et les règles des détenteurs de plus de 10 % ; les pages de détail montrent toutes les conditions dans une carte groupée ; les erreurs s’affichent sous leur champ ; les listes utilisent le sélecteur du téléphone. L’import depuis Pulley est retiré. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
