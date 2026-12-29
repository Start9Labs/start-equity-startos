import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.0.0:0',
  releaseNotes: {
    en_US:
      'StartEquity 1.0.0: any group you choose, such as a committee or a single director, can approve grants, and you can connect an existing account to single sign-on from your account page. Signing in and out is better protected.',
    es_ES:
      'StartEquity 1.0.0: cualquier grupo que elijas, como un comité o un solo miembro de la junta, puede aprobar las concesiones, y puedes conectar una cuenta existente al inicio de sesión único desde tu página de cuenta. El inicio y el cierre de sesión están mejor protegidos.',
    de_DE:
      'StartEquity 1.0.0: Jede von dir gewählte Gruppe, etwa ein Ausschuss oder ein einzelnes Board-Mitglied, kann Zuteilungen genehmigen, und du kannst ein bestehendes Konto auf deiner Kontoseite mit Single Sign-on verbinden. An- und Abmeldung sind besser geschützt.',
    pl_PL:
      'StartEquity 1.0.0: przydziały może zatwierdzać dowolna wybrana grupa, na przykład komitet lub jeden członek zarządu, a istniejące konto można połączyć z logowaniem jednokrotnym na stronie konta. Logowanie i wylogowywanie są lepiej chronione.',
    fr_FR:
      'StartEquity 1.0.0 : tout groupe de votre choix, comme un comité ou un seul administrateur, peut approuver les attributions, et vous pouvez relier un compte existant à l’authentification unique depuis votre page de compte. La connexion et la déconnexion sont mieux protégées.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
