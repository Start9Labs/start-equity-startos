import { utils } from '@start9labs/start-sdk'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { adminUsername, chownCommand, mounts } from '../utils'

const { InputSpec, Value } = sdk

const adminCli = (
  effects: Parameters<typeof sdk.SubContainer.withTemp>[0],
  args: string[],
  input?: string,
) =>
  sdk.SubContainer.withTemp(
    effects,
    { imageId: 'start-equity' },
    mounts,
    'set-admin-password',
    async (sub) => {
      await sub.execFail(chownCommand, { user: 'root', timeout: null })
      const { stdout } = await sub.execFail(
        ['node', 'build/admin.js', ...args],
        { cwd: '/app/server', user: 'node', input },
      )
      return stdout.toString()
    },
  )

export const inputSpec = InputSpec.of({
  admin: Value.dynamicSelect(async ({ effects }) => {
    const listed: string[] = JSON.parse(
      await adminCli(effects, ['--list=admins']),
    )
    const admins = listed.length ? listed : [adminUsername]
    return {
      name: i18n('Admin'),
      description: i18n(
        'The account that gets the new password, by the name it signs in with.',
      ),
      values: Object.fromEntries(admins.map((name) => [name, name])),
      default: admins.includes(adminUsername) ? adminUsername : admins[0],
    }
  }),
})

export const setAdminPassword = sdk.Action.withInput(
  'set-admin-password',

  async () => ({
    name: i18n('Set Admin Password'),
    description: i18n(
      'Generate a new random password for a StartEquity admin account.',
    ),
    warning: i18n(
      'If the account already exists, its old password stops working, single sign-on is turned off for it, and every browser signed in to it is signed out.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  inputSpec,

  async () => null,

  async ({ effects, input: { admin } }) => {
    const password = utils.getDefaultString({
      charset: 'a-z,A-Z,0-9',
      len: 32,
    })
    await adminCli(effects, [admin, 'admin'], `${password}\n`)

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
            value: admin,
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
