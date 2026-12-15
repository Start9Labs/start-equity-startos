import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.11:0',
  releaseNotes: {
    en_US:
      'StartEquity 0.1.11: an account page for changing your password and sign-in email, password reset by email, linking an admin or viewer to their stakeholder, single sign-on through an OpenID Connect provider such as Pocket ID, and emails asking stakeholders to accept new securities. New actions set the address emailed links use and configure single sign-on. Requires StartOS 0.4.3.',
    es_ES:
      'StartEquity 0.1.11: una página de cuenta para cambiar la contraseña y el correo de inicio de sesión, restablecimiento de contraseña por correo, vinculación de un administrador o lector con su accionista, inicio de sesión único mediante un proveedor OpenID Connect como Pocket ID, y correos que piden a los accionistas aceptar nuevos valores. Nuevas acciones fijan la dirección de los enlaces enviados por correo y configuran el inicio de sesión único. Requiere StartOS 0.4.3.',
    de_DE:
      'StartEquity 0.1.11: eine Kontoseite zum Ändern von Passwort und Anmelde-E-Mail, Zurücksetzen des Passworts per E-Mail, Verknüpfen eines Admins oder Betrachters mit seinem Stakeholder, Single Sign-On über einen OpenID-Connect-Anbieter wie Pocket ID und E-Mails, die Stakeholder bitten, neue Wertpapiere anzunehmen. Neue Aktionen legen die Adresse für Links in E-Mails fest und richten Single Sign-On ein. Erfordert StartOS 0.4.3.',
    pl_PL:
      'StartEquity 0.1.11: strona konta do zmiany hasła i adresu e-mail logowania, reset hasła e-mailem, powiązanie administratora lub przeglądającego z jego udziałowcem, logowanie jednokrotne przez dostawcę OpenID Connect, takiego jak Pocket ID, oraz e-maile z prośbą do udziałowców o akceptację nowych papierów wartościowych. Nowe akcje ustawiają adres używany w wysyłanych linkach i konfigurują logowanie jednokrotne. Wymaga StartOS 0.4.3.',
    fr_FR:
      'StartEquity 0.1.11 : une page de compte pour changer son mot de passe et son e-mail de connexion, la réinitialisation du mot de passe par e-mail, l’association d’un administrateur ou d’un lecteur à son actionnaire, l’authentification unique via un fournisseur OpenID Connect comme Pocket ID, et des e-mails demandant aux actionnaires d’accepter de nouveaux titres. De nouvelles actions définissent l’adresse des liens envoyés par e-mail et configurent l’authentification unique. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
