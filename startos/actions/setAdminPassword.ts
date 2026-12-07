import { utils } from '@start9labs/start-sdk'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { adminUsername, chownCommand, mounts } from '../utils'

export const setAdminPassword = sdk.Action.withoutInput(
  'set-admin-password',

  async () => ({
    name: i18n('Set Admin Password'),
    description: i18n(
      'Generate a new random password for the StartEquity admin account.',
    ),
    warning: i18n(
      'If an admin password is already set, this replaces it: the old one stops working, and every admin session is signed out.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  async ({ effects }) => {
    const password = utils.getDefaultString({
      charset: 'a-z,A-Z,0-9',
      len: 32,
    })

    await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'start-equity' },
      mounts,
      'set-admin-password',
      async (sub) => {
        await sub.execFail(chownCommand, { user: 'root', timeout: null })
        await sub.execFail(['node', 'build/admin.js', adminUsername, 'admin'], {
          cwd: '/app/server',
          user: 'node',
          input: `${password}\n`,
        })
      },
    )

    return {
      version: '1',
      title: i18n('StartEquity Admin Credentials'),
      message: i18n('Use these credentials to sign in to StartEquity.'),
      result: {
        type: 'group',
        value: [
          {
            type: 'single',
            name: i18n('Username'),
            description: null,
            value: adminUsername,
            masked: false,
            copyable: true,
            qr: false,
            launchable: false,
          },
          {
            type: 'single',
            name: i18n('Password'),
            description: null,
            value: password,
            masked: true,
            copyable: true,
            qr: false,
            launchable: false,
          },
        ],
      },
    }
  },
)
