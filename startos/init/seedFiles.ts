import { randomBytes } from 'node:crypto'
import { storeJson } from '../fileModels/store.json'
import { sdk } from '../sdk'

export const seedFiles = sdk.setupOnInit(async (effects, kind) => {
  const key = await storeJson.read((s) => s.pocketIdRegistrationKey).once()
  await storeJson.merge(effects, {
    pocketIdRegistrationKey: key || randomBytes(32).toString('hex'),
    // A keep-data reinstall starts without the previous installation's tasks.
    ...(kind === 'install' && { pocketIdRequested: '' }),
  })
})
