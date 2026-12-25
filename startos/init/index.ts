import { sdk } from '../sdk'
import { dependencies } from '../dependencies'
import { setInterfaces } from '../interfaces'
import { versionGraph } from '../versions'
import { actions } from '../actions'
import { restoreInit } from '../backups'
import { syncSigning } from '../signing'
import { syncPocketId, unregisterPocketId } from './pocketId'
import { seedFiles } from './seedFiles'
import { taskSetAdminPassword } from './taskSetAdminPassword'

export const init = sdk.setupInit(
  restoreInit,
  versionGraph,
  seedFiles,
  setInterfaces,
  actions,
  dependencies,
  syncPocketId,
  syncSigning,
  taskSetAdminPassword,
)

export const uninit = sdk.setupUninit(unregisterPocketId, versionGraph)
