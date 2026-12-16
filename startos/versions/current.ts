import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.14:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.14: a plan sets exercise windows for each kind of termination and an option term, which new option grants start from; repurchase rights can be set on a plan or a certificate, differ by kind of termination, and are shown for each termination, priced and dated. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.14: un plan define plazos de ejercicio para cada tipo de baja y una duración de la opción, de los que parten las nuevas concesiones de opciones; los derechos de recompra pueden definirse en un plan o un certificado, variar según el tipo de baja y se muestran para cada baja, con precio y fecha. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.14: Ein Plan legt Ausübungsfristen für jede Art des Ausscheidens und eine Optionslaufzeit fest, von denen neue Optionszuteilungen ausgehen; Rückkaufrechte lassen sich für einen Plan oder ein Zertifikat festlegen, nach Art des Ausscheidens unterscheiden und werden für jedes Ausscheiden mit Preis und Frist angezeigt. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.14: plan określa terminy wykonania opcji dla każdego rodzaju zakończenia współpracy oraz okres ważności opcji, od których zaczynają się nowe przydziały opcji; prawa odkupu można ustawić dla planu lub certyfikatu, mogą zależeć od rodzaju zakończenia współpracy i są pokazywane dla każdego zakończenia wraz z ceną i terminem. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.14 : un plan fixe des délais d’exercice pour chaque type de départ et une durée d’option, dont partent les nouvelles attributions d’options ; les droits de rachat peuvent être fixés sur un plan ou un certificat, varier selon le type de départ et sont affichés pour chaque départ, avec leur prix et leur échéance. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
