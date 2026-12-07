import { setAdminPassword } from '../actions/setAdminPassword'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const taskSetAdminPassword = sdk.setupOnInit(async (effects, kind) => {
  if (kind === 'install') {
    await sdk.action.createOwnTask(effects, setAdminPassword, 'critical', {
      reason: i18n('Set the admin password before signing in to StartEquity'),
    })
  }
})
