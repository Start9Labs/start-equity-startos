import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.22:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.22: with SMTP configured, people can sign in with a link emailed to them, and someone you invite no longer needs a password, though they can still set one. The sign-in page shows single sign-on first and asks for an email or password only when you pick that. With the Pocket ID on this server, StartEquity brings its logo: run the new Register an App task. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.22: con SMTP configurado, las personas pueden iniciar sesión con un enlace enviado a su correo, y quien recibe una invitación ya no necesita contraseña, aunque puede establecer una. La página de inicio de sesión muestra primero el inicio de sesión único y solo pide el correo o la contraseña cuando eliges esa opción. Con el Pocket ID de este servidor, StartEquity aporta su logotipo: ejecuta la nueva tarea Registrar una aplicación. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.22: Mit eingerichtetem SMTP können sich Personen über einen per E-Mail gesendeten Link anmelden, und wer eingeladen wird, braucht kein Passwort mehr, kann aber weiterhin eines festlegen. Die Anmeldeseite zeigt Single Sign-On zuerst und fragt erst nach E-Mail oder Passwort, wenn du das auswählst. Mit dem Pocket ID auf diesem Server bringt StartEquity sein Logo mit: Führe die neue Aufgabe „App registrieren“ aus. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.22: po skonfigurowaniu SMTP można logować się linkiem wysłanym e-mailem, a zaproszona osoba nie potrzebuje już hasła, choć nadal może je ustawić. Strona logowania pokazuje najpierw logowanie jednokrotne i pyta o e-mail lub hasło dopiero po wybraniu tej opcji. Z Pocket ID na tym serwerze StartEquity dostarcza swoje logo: uruchom nowe zadanie „Zarejestruj aplikację”. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.22 : avec SMTP configuré, on peut se connecter par un lien reçu par e-mail, et une personne invitée n’a plus besoin de mot de passe, même si elle peut toujours en définir un. La page de connexion présente d’abord l’authentification unique et ne demande l’e-mail ou le mot de passe que si vous choisissez cette option. Avec le Pocket ID de ce serveur, StartEquity apporte son logo : exécutez la nouvelle tâche « Enregistrer une application ». Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
