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
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: '/store.json' },
  shape,
)
