import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { signingServices } from '../signing'

const { InputSpec, Value } = sdk

export const inputSpec = InputSpec.of({
  signing: Value.select({
    name: i18n('Signing Service'),
    description: i18n(
      'The service on this server that holds your agreements and collects signatures.',
    ),
    values: {
      none: i18n('None'),
      documenso: signingServices.documenso.title,
      docuseal: signingServices.docuseal.title,
    },
    default: 'none',
  }),
})

export const manageSigning = sdk.Action.withInput(
  'manage-signing',

  async () => ({
    name: i18n('Configure Agreement Signing'),
    description: i18n(
      'Have holders sign agreements through the Documenso or DocuSeal on this server.',
    ),
    warning: i18n(
      'If StartEquity is already connected to a signing service on this server, disconnect it on StartEquity’s Agreements page before changing this. Agreements waiting to be signed can’t be followed otherwise.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  inputSpec,

  async () => ({
    signing:
      (await storeJson.read((s) => s.signing).once()) ?? ('none' as const),
  }),

  async ({ effects, input }) => {
    const signing = input.signing === 'none' ? null : input.signing
    await storeJson.merge(effects, { signing })
    if (!signing) return
    const { title } = signingServices[signing]
    return {
      version: '1' as const,
      title: i18n('Connect ${service}', { service: title }),
      message: i18n(
        'Create an API key in ${service}. Then, in StartEquity, open Agreements and connect ${service} with it.',
        { service: title },
      ),
      result: null,
    }
  },
)
