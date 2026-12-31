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
  'Generate a new random password for a StartEquity admin account.': 7,
  'For an existing account, this replaces its password, removes its single sign-on link, and ends its sessions. It does not revoke access at the identity provider.': 8,
  'StartEquity Admin Credentials': 9,
  'Use these credentials to sign in to StartEquity.': 10,
  Username: 11,
  Password: 12,
  Admin: 73,
  'The account that gets the new password, by the name it signs in with.': 74,

  // init/taskSetAdminPassword.ts
  'Set the admin password before signing in to StartEquity': 13,

  // actions/manageSmtp.ts
  'Configure SMTP': 14,
  'Choose how StartEquity sends sign-in links and other emails. Without SMTP, admins send invitation links themselves.': 15,

  // primaryUrl.ts, actions/manageSso.ts
  'Set Primary URL': 16,
  'Choose the address StartEquity uses for emailed sign-in links, password resets, requests to accept a security, and single sign-on.': 17,
  'Primary URL': 18,
  'Pick the address the people you email use to reach StartEquity. Only HTTPS addresses are offered.': 19,
  'Single Sign-On': 20,
  'Let your team sign in through a provider. Pocket ID on this server: StartEquity registers itself; you run one task on Pocket ID’s page and copy nothing. Another provider: enter the OpenID Connect client you registered for StartEquity there.': 21,
  Disabled: 22,
  'Another provider': 23,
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
  'Let your team sign in through an OpenID Connect provider, with their role from its groups.': 42,
  'Register StartEquity with your provider': 43,
  'Register these addresses with the provider. Open StartEquity at the Primary URL for single sign-on. If the address changes, register it again.': 44,
  'Redirect URI': 45,
  'Back-channel logout URI': 46,
  'Enter a group name without commas or surrounding spaces': 47,
  'Cannot be blank': 48,
  'Enable an HTTPS domain or .local address for the Web UI before configuring single sign-on.': 49,
  'Pocket ID on this server': 50,
  'Register StartEquity with Pocket ID': 51,
  'In Pocket ID, create the company-wide group named ${group} with display name ${label} if you have none, then run the Register an App task if one is shown. Put admins in that group or “StartEquity: Admin”, and viewers in “StartEquity: Viewer”. Someone who already has a StartEquity account keeps it when their verified Pocket ID email is the one they sign in with here.': 52,

  // dependencies.ts
  'Where your team signs in, when Configure Single Sign-On uses the Pocket ID on this server.': 53,

  // init/pocketId.ts
  'Register StartEquity with Pocket ID, so your team can sign in with the groups that give their roles.': 54,

  // actions/manageSigning.ts
  'Signing Service': 55,
  'The service that holds your agreements and collects signatures. On this server: run one task on its page and copy nothing. On another server: enter its address and an API key.': 56,
  'Not used': 57,
  '${service} on this server': 58,
  'On another server': 59,
  Service: 60,
  'Web Address': 61,
  'Where you open the service in a browser. StartEquity sends its API key and your agreements to this address, so make sure the connection to it is private: HTTPS, or a network only you control, such as a VPN or tunnel. With HTTPS, the service needs a certificate that browsers trust without any setup.': 62,
  'Enter an http:// or https:// address without credentials, a query, or a fragment': 63,
  'API Key': 64,
  'In Documenso: Team Settings → API Tokens. In DocuSeal: Settings → API.': 65,
  'Cannot contain spaces': 66,
  'Configure Agreement Signing': 67,
  'Have holders sign agreements through Documenso or DocuSeal, on this server or another.': 68,
  'Connect ${service}': 69,
  'Install ${service} if you haven’t, set it up, and run the Connect an App task on its page. Then open Templates in StartEquity.': 70,

  // dependencies.ts, signing
  'Where holders sign their agreements, when Configure Agreement Signing uses it.': 71,

  // signing.ts
  'Let StartEquity send agreements to sign and collect them.': 72,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
