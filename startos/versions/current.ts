import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.3:0',
  releaseNotes: {
    en_US:
      'Invite stakeholders, viewers and admins from the new Users page; a holder signs in with their email and sees only their own equity. Run Configure SMTP to have StartEquity email the invitations; without it, copy each invitation link and send it yourself. Requires StartOS 0.4.3.',
    es_ES:
      'Invita a partícipes, lectores y administradores desde la nueva página Usuarios; un partícipe inicia sesión con su correo y solo ve su propia participación. Ejecuta Configurar SMTP para que StartEquity envíe las invitaciones por correo; sin ello, copia cada enlace de invitación y envíalo tú mismo. Requiere StartOS 0.4.3.',
    de_DE:
      'Laden Sie Anteilseigner, Betrachter und Admins über die neue Seite Benutzer ein; ein Anteilseigner meldet sich mit seiner E-Mail-Adresse an und sieht nur seine eigenen Anteile. Führen Sie SMTP konfigurieren aus, damit StartEquity die Einladungen per E-Mail versendet; andernfalls kopieren Sie jeden Einladungslink und versenden ihn selbst. Erfordert StartOS 0.4.3.',
    pl_PL:
      'Zapraszaj udziałowców, przeglądających i administratorów z nowej strony Użytkownicy; udziałowiec loguje się swoim adresem e-mail i widzi tylko własne udziały. Uruchom Skonfiguruj SMTP, aby StartEquity wysyłał zaproszenia e-mailem; bez tego skopiuj każdy link z zaproszeniem i wyślij go sam. Wymaga StartOS 0.4.3.',
    fr_FR:
      "Invitez des porteurs, des lecteurs et des administrateurs depuis la nouvelle page Utilisateurs ; un porteur se connecte avec son e-mail et ne voit que sa propre participation. Lancez Configurer SMTP pour que StartEquity envoie les invitations par e-mail ; sinon, copiez chaque lien d'invitation et envoyez-le vous-même. Nécessite StartOS 0.4.3.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
