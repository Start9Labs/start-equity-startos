import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.27:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.27: the sidebar groups its pages. Agreements is now Templates, and Documents is now Files, both under Documents. Reports and the download button in the header are replaced by Export on the cap table page. Templates links to free forms from Y Combinator and Clerky.',
    es_ES:
      'StartEquity 0.1.27: la barra lateral agrupa sus páginas. Agreements ahora se llama Templates, y Documents ahora se llama Files; ambas están en Documents. Export, en la página de la tabla de capitalización, sustituye a Reports y al botón de descarga del encabezado. Templates enlaza a formularios gratuitos de Y Combinator y Clerky.',
    de_DE:
      'StartEquity 0.1.27: Die Seitenleiste fasst ihre Seiten in Gruppen zusammen. „Agreements“ heißt jetzt „Templates“ und „Documents“ heißt jetzt „Files“, beide unter „Documents“. „Export“ auf der Seite der Cap Table ersetzt „Reports“ und die Download-Schaltfläche in der Kopfzeile. „Templates“ verlinkt kostenlose Vorlagen von Y Combinator und Clerky.',
    pl_PL:
      'StartEquity 0.1.27: strony na pasku bocznym są podzielone na grupy. Agreements to teraz Templates, a Documents to teraz Files; obie są w grupie Documents. Export na stronie tabeli kapitalizacji zastępuje Reports i przycisk pobierania w nagłówku. Templates zawiera linki do bezpłatnych formularzy Y Combinator i Clerky.',
    fr_FR:
      'StartEquity 0.1.27 : la barre latérale regroupe ses pages. Agreements s’appelle désormais Templates et Documents s’appelle désormais Files, toutes deux sous Documents. Export, sur la page de la table de capitalisation, remplace Reports et le bouton de téléchargement de l’en-tête. Templates propose des liens vers des formulaires gratuits de Y Combinator et Clerky.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
