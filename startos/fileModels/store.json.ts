import { FileHelper, smtpShape, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

const shape = z.looseObject({
  smtp: smtpShape.catch({ selection: 'disabled', value: {} }),
  primaryUrl: z.string().nullable().catch(null),
  sso: z
    .looseObject({
      issuer: z.string(),
      clientId: z.string(),
      clientSecret: z.string(),
      tokenEndpointAuthMethod: z.enum([
        'client_secret_basic',
        'client_secret_post',
      ]),
      name: z.string(),
      adminGroups: z.array(z.string()),
      viewerGroups: z.array(z.string()),
    })
    .nullable()
    .catch(null),
  /** Sign-in through the Pocket ID on this server, instead of `sso`; init keeps the issuer. */
  pocketId: z
    .looseObject({ issuer: z.string().catch(''), clientSecret: z.string() })
    .nullable()
    .catch(null),
  /** Proves StartEquity's ownership of its client in the Pocket ID on this server. */
  pocketIdRegistrationKey: z.string().catch(''),
  /** Fingerprint of the last Register an App request raised. Empty requests registration. */
  pocketIdRequested: z.string().catch(''),
  /** The service on this server that collects signatures, instead of `signingElsewhere`. */
  signing: z.enum(['documenso', 'docuseal']).nullable().catch(null),
  signingElsewhere: z
    .looseObject({
      service: z.enum(['documenso', 'docuseal']),
      address: z.string(),
      apiKey: z.string(),
    })
    .nullable()
    .catch(null),
  /** StartEquity's API key for each service on this server, which Connect an App gives it. */
  signingKeys: z
    .looseObject({
      documenso: z.string().catch(''),
      docuseal: z.string().catch(''),
    })
    .catch({ documenso: '', docuseal: '' }),
  /** The service last asked to accept its key. Null asks again. */
  signingRequested: z.enum(['documenso', 'docuseal']).nullable().catch(null),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: '/store.json' },
  shape,
)
