import { sdk } from '../sdk'
import { primaryUrl } from '../primaryUrl'
import { manageSmtp } from './manageSmtp'
import { manageSso } from './manageSso'
import { setAdminPassword } from './setAdminPassword'

export const actions = sdk.Actions.of()
  .addAction(setAdminPassword)
  .addAction(manageSmtp)
  .addAction(primaryUrl.action)
  .addAction(manageSso)
