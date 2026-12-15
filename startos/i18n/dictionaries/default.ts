export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting StartEquity': 0,
  'Web Interface': 1,
  'The web interface is ready': 2,
  'The web interface is not ready': 3,

  // interfaces.ts
  'Web UI': 4,
  'The StartEquity web interface': 5,

  // actions/setAdminPassword.ts
  'Set Admin Password': 6,
  'Generate a new random password for the StartEquity admin account.': 7,
  'If an admin password is already set, this replaces it: the old one stops working, and every admin session is signed out.': 8,
  'StartEquity Admin Credentials': 9,
  'Use these credentials to sign in to StartEquity.': 10,
  Username: 11,
  Password: 12,

  // init/taskSetAdminPassword.ts
  'Set the admin password before signing in to StartEquity': 13,

  // actions/manageSmtp.ts
  'Configure SMTP': 14,
  'Choose how StartEquity emails invitations. Without SMTP, admins copy each invitation link and send it themselves.': 15,

  // primaryUrl.ts, actions/manageSso.ts
  'Set Primary URL': 16,
  'Choose the address StartEquity uses for password reset emails, requests to accept a security, and single sign-on.': 17,
  'Primary URL': 18,
  'Pick the address the people you email use to reach StartEquity. Only HTTPS addresses are offered.': 19,
  'Single Sign-On': 20,
  'Let people sign in through an OpenID Connect provider, such as Pocket ID, beside their passwords.': 21,
  Disabled: 22,
  Enabled: 23,
  'Issuer URL': 24,
  'The provider’s address, as its OpenID Connect discovery document names it. StartEquity must be able to reach it and trust its certificate.': 25,
  'Enter an HTTPS issuer URL without credentials, a query, or a fragment': 26,
  'Client ID': 27,
  'The ID of the client you registered for StartEquity at the provider.': 28,
  'Client Secret': 29,
  'The client’s secret, from the provider.': 30,
  'Client Authentication': 31,
  'How StartEquity presents the secret. Match the client’s registration; most providers expect HTTP Basic.': 32,
  'HTTP Basic': 33,
  'In the request body': 34,
  'Button Name': 35,
  'What the sign-in button calls the provider: “Sign in with …”.': 36,
  'Admin Groups': 37,
  'Members of any of these provider groups sign in as admins. Names must match exactly.': 38,
  'Viewer Groups': 39,
  'Members of any of these provider groups sign in as viewers, unless an admin group applies. Names must match exactly.': 40,
  'Configure Single Sign-On': 41,
  'Let your team sign in through an OpenID Connect provider, with their role from its groups. Everyone else, such as outside investors, keeps signing in with a password.': 42,
  'Register StartEquity with your provider': 43,
  'Register these addresses with the provider. Open StartEquity at the Primary URL for single sign-on. If the address changes, register it again.': 44,
  'Redirect URI': 45,
  'Back-channel logout URI': 46,
  'Enter a group name without commas or surrounding spaces': 47,
  'Cannot be blank': 48,
  'Enable an HTTPS domain or .local address for the Web UI before configuring single sign-on.': 49,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
