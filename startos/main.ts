import type { T } from '@start9labs/start-sdk'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { readPublicOrigin } from './primaryUrl'
import { sdk } from './sdk'
import { chownCommand, mounts, uiPort } from './utils'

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

  const subcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'start-equity' },
    mounts,
    'start-equity-sub',
  )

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
          ...(mail && {
            SMTP_HOST: mail.host,
            SMTP_PORT: String(mail.port),
            SMTP_SECURITY: mail.security,
            SMTP_USERNAME: mail.username,
            SMTP_PASSWORD: mail.password ?? '',
            SMTP_FROM: mail.from,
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
