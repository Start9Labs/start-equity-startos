import { randomBytes } from 'node:crypto'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { readPublicOrigin } from '../primaryUrl'
import { sdk } from '../sdk'
import { oidcPaths, parseHttpsUrl, pocketIdGroups } from '../utils'

const { InputSpec, List, Value, Variants } = sdk
const issuerFormat = i18n(
  'Enter an HTTPS issuer URL without credentials, a query, or a fragment',
)
const nonBlank = [{ regex: '.*\\S.*', description: i18n('Cannot be blank') }]

const groups = (name: string, description: string, group: string) =>
  Value.list(
    List.text(
      { name, description, default: [group], minLength: 0 },
      {
        placeholder: group,
        patterns: [
          {
            regex: '[^,\\s](?:[^,]*[^,\\s])?',
            description: i18n(
              'Enter a group name without commas or surrounding spaces',
            ),
          },
        ],
      },
    ),
  )

export const inputSpec = InputSpec.of({
  sso: Value.union({
    name: i18n('Single Sign-On'),
    description: i18n(
      'Let your team sign in through a provider, beside their passwords. Pocket ID on this server: StartEquity registers itself; you run one task on Pocket ID’s page and copy nothing. Another provider: enter the OpenID Connect client you registered for StartEquity there.',
    ),
    default: 'disabled',
    variants: Variants.of({
      disabled: { name: i18n('Disabled'), spec: InputSpec.of({}) },
      'this-server': {
        name: i18n('Pocket ID on this server'),
        spec: InputSpec.of({}),
      },
      'other-provider': {
        name: i18n('Another provider'),
        spec: InputSpec.of({
          issuer: Value.text({
            name: i18n('Issuer URL'),
            description: i18n(
              'The provider’s address, as its OpenID Connect discovery document names it. StartEquity must be able to reach it and trust its certificate.',
            ),
            required: true,
            default: null,
            placeholder: 'https://id.example.com',
            patterns: [
              {
                regex: 'https://[^\\s?#]+',
                description: issuerFormat,
              },
            ],
          }),
          clientId: Value.text({
            name: i18n('Client ID'),
            description: i18n(
              'The ID of the client you registered for StartEquity at the provider.',
            ),
            required: true,
            default: null,
            patterns: nonBlank,
          }),
          clientSecret: Value.text({
            name: i18n('Client Secret'),
            description: i18n('The client’s secret, from the provider.'),
            required: true,
            default: null,
            masked: true,
          }),
          tokenEndpointAuthMethod: Value.select({
            name: i18n('Client Authentication'),
            description: i18n(
              'How StartEquity presents the secret. Match the client’s registration; most providers expect HTTP Basic.',
            ),
            values: {
              client_secret_basic: i18n('HTTP Basic'),
              client_secret_post: i18n('In the request body'),
            },
            default: 'client_secret_basic',
          }),
          name: Value.text({
            name: i18n('Button Name'),
            description: i18n(
              'What the sign-in button calls the provider: “Sign in with …”.',
            ),
            required: true,
            default: 'Pocket ID',
            patterns: nonBlank,
          }),
          adminGroups: groups(
            i18n('Admin Groups'),
            i18n(
              'Members of any of these provider groups sign in as admins. Names must match exactly.',
            ),
            'startequity-admin',
          ),
          viewerGroups: groups(
            i18n('Viewer Groups'),
            i18n(
              'Members of any of these provider groups sign in as viewers, unless an admin group applies. Names must match exactly.',
            ),
            'startequity-viewer',
          ),
        }),
      },
    }),
  }),
})

export const manageSso = sdk.Action.withInput(
  'manage-sso',

  async () => ({
    name: i18n('Configure Single Sign-On'),
    description: i18n(
      'Let your team sign in through an OpenID Connect provider, with their role from its groups. Everyone else, such as outside investors, keeps signing in with a password.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  inputSpec,

  async () => {
    const store = await storeJson
      .read(({ pocketId, sso }) => ({ pocketId, sso }))
      .once()
    return {
      sso: store?.pocketId
        ? { selection: 'this-server' as const, value: {} }
        : store?.sso
          ? { selection: 'other-provider' as const, value: store.sso }
          : { selection: 'disabled' as const, value: {} },
    }
  },

  async ({ effects, input }) => {
    if (input.sso.selection === 'disabled') {
      await storeJson.merge(effects, { sso: null, pocketId: null })
      return
    }
    const origin = await readPublicOrigin(effects).once()
    if (!origin) {
      throw new Error(
        i18n(
          'Enable an HTTPS domain or .local address for the Web UI before configuring single sign-on.',
        ),
      )
    }
    if (input.sso.selection === 'this-server') {
      const current = await storeJson.read((s) => s.pocketId).once()
      await storeJson.merge(effects, {
        sso: null,
        pocketId: {
          issuer: current?.issuer ?? '',
          clientSecret:
            current?.clientSecret || randomBytes(32).toString('base64url'),
        },
        pocketIdRequested: '',
      })
      return {
        version: '1' as const,
        title: i18n('Register StartEquity with Pocket ID'),
        message: i18n(
          'In Pocket ID, create the company-wide group named ${group} with display name ${label} if you have none, then run the Register an App task if one is shown. Put admins in that group or “StartEquity: Admin”, and viewers in “StartEquity: Viewer”. Someone who already has a StartEquity account keeps it when their verified Pocket ID email is the one they sign in with here.',
          { group: pocketIdGroups.sharedAdmins, label: 'Admins' },
        ),
        result: null,
      }
    }

    const sso = input.sso.value
    const issuer = parseHttpsUrl(sso.issuer)
    if (!issuer || issuer.username || issuer.password) {
      throw new Error(issuerFormat)
    }
    // OIDC discovery compares the full issuer URL, including trailing slashes.
    await storeJson.merge(effects, { sso, pocketId: null })

    const url = (name: string, path: string) => ({
      type: 'single' as const,
      name,
      description: null,
      value: `${origin}${path}`,
      copyable: true,
      masked: false,
      qr: false,
      launchable: false,
    })
    return {
      version: '1' as const,
      title: i18n('Register StartEquity with your provider'),
      message: i18n(
        'Register these addresses with the provider. Open StartEquity at the Primary URL for single sign-on. If the address changes, register it again.',
      ),
      result: {
        type: 'group' as const,
        value: [
          url(i18n('Redirect URI'), oidcPaths.callback),
          url(i18n('Back-channel logout URI'), oidcPaths.backchannelLogout),
        ],
      },
    }
  },
)
