import type { T } from '@start9labs/start-sdk'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { readPublicOrigin } from './primaryUrl'
import { sdk } from './sdk'
import { signingEnv } from './signing'
import {
  chownCommand,
  mounts,
  oidcGroupEnv,
  oidcSettings,
  uiPort,
} from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting StartEquity'))

  const smtp = await storeJson.read((s) => s.smtp).const(effects)
  let mail: T.SmtpValue | null = null
  if (smtp?.selection === 'system') {
    mail = await sdk.getSystemSmtp(effects).const()
    if (mail && smtp.value.customFrom) mail.from = smtp.value.customFrom
  } else if (smtp?.selection === 'custom') {
    const { host, from, username, password, security } =
      smtp.value.provider.value
    mail = {
      host,
      port: Number(security.value.port),
      from,
      username,
      password,
      security: security.selection,
    }
  }

  const origin = await readPublicOrigin(effects).const()
  const providers = await storeJson
    .read(({ pocketId, sso }) => ({ pocketId, sso }))
    .const(effects)
  const sso = providers && oidcSettings(providers)

  const signing = await signingEnv(effects)

  const subcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'start-equity' },
    mounts,
    'start-equity-sub',
  )
  const startOsCaPath = '/app/startos-root-ca.crt'
  if (sso) {
    await subcontainer.writeFile(startOsCaPath, await sdk.getRootCa(effects), {
      mode: 0o644,
    })
  }

  return sdk.Daemons.of(effects)
    .addOneshot('chown', {
      subcontainer,
      exec: { command: chownCommand, user: 'root' },
      requires: [],
    })
    .addDaemon('primary', {
      subcontainer,
      exec: {
        command: sdk.useEntrypoint(),
        env: {
          ...(origin && { PUBLIC_ORIGIN: origin }),
          ...signing,
          ...(mail && {
            SMTP_HOST: mail.host,
            SMTP_PORT: String(mail.port),
            SMTP_SECURITY: mail.security,
            SMTP_USERNAME: mail.username,
            SMTP_PASSWORD: mail.password ?? '',
            SMTP_FROM: mail.from,
          }),
          ...(sso && {
            OIDC_ISSUER: sso.issuer,
            OIDC_CLIENT_ID: sso.clientId,
            OIDC_CLIENT_SECRET: sso.clientSecret,
            OIDC_TOKEN_ENDPOINT_AUTH_METHOD: sso.tokenEndpointAuthMethod,
            OIDC_NAME: sso.name,
            OIDC_ADMIN_GROUPS: oidcGroupEnv(sso.adminGroups),
            OIDC_VIEWER_GROUPS: oidcGroupEnv(sso.viewerGroups),
            NODE_EXTRA_CA_CERTS: startOsCaPath,
          }),
        },
      },
      ready: {
        display: i18n('Web Interface'),
        fn: () =>
          sdk.healthCheck.checkWebUrl(
            effects,
            `http://localhost:${uiPort}/_api/health`,
            {
              successMessage: i18n('The web interface is ready'),
              errorMessage: i18n('The web interface is not ready'),
            },
          ),
      },
      requires: ['chown'],
    })
})
