import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { signingServices } from '../signing'

const { InputSpec, Value, Variants } = sdk
const signingAddressFormat = i18n(
  'Enter an http:// or https:// address without credentials, a query, or a fragment',
)

export const inputSpec = InputSpec.of({
  signing: Value.union({
    name: i18n('Signing Service'),
    description: i18n(
      'The service that holds your agreements and collects signatures. On this server: run one task on its page and copy nothing. On another server: enter its address and an API key.',
    ),
    default: 'none',
    variants: Variants.of({
      none: { name: i18n('Not used'), spec: InputSpec.of({}) },
      documenso: {
        name: i18n('${service} on this server', {
          service: signingServices.documenso.title,
        }),
        spec: InputSpec.of({}),
      },
      docuseal: {
        name: i18n('${service} on this server', {
          service: signingServices.docuseal.title,
        }),
        spec: InputSpec.of({}),
      },
      elsewhere: {
        name: i18n('On another server'),
        spec: InputSpec.of({
          service: Value.select({
            name: i18n('Service'),
            description: null,
            values: {
              documenso: signingServices.documenso.title,
              docuseal: signingServices.docuseal.title,
            },
            default: 'documenso',
          }),
          address: Value.text({
            name: i18n('Web Address'),
            description: i18n(
              'Where you open the service in a browser. StartEquity sends its API key and your agreements to this address, so make sure the connection to it is private: HTTPS, or a network only you control, such as a VPN or tunnel. With HTTPS, the service needs a certificate that browsers trust without any setup.',
            ),
            required: true,
            default: null,
            placeholder: 'https://sign.example.com',
            patterns: [
              {
                regex: 'https?://[^\\s?#@]+',
                description: signingAddressFormat,
              },
            ],
          }),
          apiKey: Value.text({
            name: i18n('API Key'),
            description: i18n(
              'In Documenso: Team Settings → API Tokens. In DocuSeal: Settings → API.',
            ),
            required: true,
            default: null,
            masked: true,
            patterns: [
              { regex: '\\S+', description: i18n('Cannot contain spaces') },
            ],
          }),
        }),
      },
    }),
  }),
})

export const manageSigning = sdk.Action.withInput(
  'manage-signing',

  async () => ({
    name: i18n('Configure Agreement Signing'),
    description: i18n(
      'Have holders sign agreements through Documenso or DocuSeal, on this server or another.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  inputSpec,

  async () => {
    const store = await storeJson
      .read(({ signing, signingElsewhere }) => ({ signing, signingElsewhere }))
      .once()
    return {
      signing: store?.signingElsewhere
        ? { selection: 'elsewhere' as const, value: store.signingElsewhere }
        : { selection: store?.signing ?? ('none' as const), value: {} },
    }
  },

  async ({ effects, input: { signing } }) => {
    if (
      signing.selection === 'elsewhere' &&
      !URL.canParse(signing.value.address)
    ) {
      throw new Error(signingAddressFormat)
    }
    if (signing.selection === 'none' || signing.selection === 'elsewhere') {
      await storeJson.merge(effects, {
        signing: null,
        signingElsewhere:
          signing.selection === 'elsewhere' ? signing.value : null,
      })
      return
    }
    await storeJson.merge(effects, {
      signing: signing.selection,
      signingElsewhere: null,
      signingRequested: null,
    })
    const { title } = signingServices[signing.selection]
    return {
      version: '1' as const,
      title: i18n('Connect ${service}', { service: title }),
      message: i18n(
        'Install ${service} if you haven’t, set it up, and run the Connect an App task on its page. Then open Templates in StartEquity.',
        { service: title },
      ),
      result: null,
    }
  },
)
