import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.1:0',
  releaseNotes: {
    en_US:
      "Importing from Pulley is a step-by-step wizard that saves your progress, so you can finish it over several days. The cap table shows each holder's voting percentage, and stock classes and equity plans have their own pages.",
    es_ES:
      'La importación desde Pulley es un asistente paso a paso que guarda tu progreso, para que puedas terminarla a lo largo de varios días. La tabla de capitalización muestra el porcentaje de voto de cada titular, y las clases de acciones y los planes de acciones tienen sus propias páginas.',
    de_DE:
      'Der Import aus Pulley ist ein schrittweiser Assistent, der Ihren Fortschritt speichert, sodass Sie ihn über mehrere Tage abschließen können. Die Cap Table zeigt den Stimmanteil jedes Inhabers, und Aktiengattungen und Aktienpläne haben eigene Seiten.',
    pl_PL:
      'Import z Pulley to kreator krok po kroku, który zapisuje postęp, więc możesz go dokończyć w ciągu kilku dni. Tabela kapitalizacji pokazuje procent głosów każdego udziałowca, a klasy akcji i plany akcyjne mają własne strony.',
    fr_FR:
      "L'import depuis Pulley est un assistant pas à pas qui enregistre votre progression, pour que vous puissiez le terminer sur plusieurs jours. La table de capitalisation affiche le pourcentage de vote de chaque détenteur, et les catégories d'actions et les plans d'actions ont leurs propres pages.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
