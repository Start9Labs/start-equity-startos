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

  // primaryUrl.ts
  'Set Primary URL': 16,
  'Choose the address StartEquity uses for password reset emails and requests to accept a security.': 17,
  'Primary URL': 18,
  'Pick the address the people you email use to reach StartEquity. Only HTTPS addresses are offered.': 19,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
