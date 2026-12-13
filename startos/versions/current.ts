import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.8:0',
  releaseNotes: {
    en_US:
      "Holders request option exercises, which admins approve or reject. Terminate a stakeholder to cancel their unvested awards and start each option's exercise window, and record expired options. An ISO grant shows its ISO and NSO split under the $100,000 limit. Model a priced round as a pro forma, with SAFE and note conversions and the option pool, then close it onto the cap table and add later closings. Requires StartOS 0.4.3.",
    es_ES:
      'Los partícipes solicitan el ejercicio de sus opciones, y los administradores lo aprueban o rechazan. Da de baja a un partícipe para cancelar sus concesiones no consolidadas e iniciar el plazo de ejercicio de cada opción, y registra las opciones vencidas. Una concesión ISO muestra su reparto entre ISO y NSO bajo el límite de 100.000 $. Modela una ronda con precio como pro forma, con la conversión de SAFE y notas convertibles y el fondo de opciones, y luego ciérrala en la tabla de capitalización y añade cierres posteriores. Requiere StartOS 0.4.3.',
    de_DE:
      'Anteilseigner beantragen die Ausübung ihrer Optionen, die Administratoren genehmigen oder ablehnen. Beenden Sie das Verhältnis zu einem Anteilseigner, um seine nicht gevesteten Zuteilungen zu stornieren und die Ausübungsfrist jeder Option zu starten, und erfassen Sie verfallene Optionen. Eine ISO-Zuteilung zeigt ihre Aufteilung in ISO und NSO unter der 100.000-$-Grenze. Modellieren Sie eine Finanzierungsrunde als Pro-forma, mit der Umwandlung von SAFEs und Wandeldarlehen und dem Optionspool, schließen Sie sie dann in der Cap Table ab und fügen Sie spätere Closings hinzu. Erfordert StartOS 0.4.3.',
    pl_PL:
      'Udziałowcy składają wnioski o wykonanie opcji, które administratorzy zatwierdzają lub odrzucają. Zakończ współpracę z udziałowcem, aby anulować jego nienabyte przydziały i rozpocząć okres wykonania każdej opcji, oraz rejestruj wygasłe opcje. Przydział ISO pokazuje podział na ISO i NSO w ramach limitu 100 000 USD. Modeluj rundę wyceny jako pro forma, z konwersją SAFE i pożyczek zamiennych oraz pulą opcji, a następnie zamknij ją w tabeli kapitalizacji i dodawaj kolejne zamknięcia. Wymaga StartOS 0.4.3.',
    fr_FR:
      "Les porteurs demandent l'exercice de leurs options, que les administrateurs approuvent ou refusent. Mettez fin à la relation avec un porteur pour annuler ses attributions non acquises et ouvrir le délai d'exercice de chaque option, et enregistrez les options expirées. Une attribution ISO affiche sa répartition entre ISO et NSO sous la limite de 100 000 $. Modélisez un tour de financement à prix fixé en pro forma, avec la conversion des SAFE et des obligations convertibles et le pool d'options, puis clôturez-le dans la table de capitalisation et ajoutez des closings ultérieurs. Nécessite StartOS 0.4.3.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
