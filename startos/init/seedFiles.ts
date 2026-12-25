import { randomBytes } from 'node:crypto'
import { storeJson } from '../fileModels/store.json'
import { sdk } from '../sdk'

const newKey = () => randomBytes(32).toString('hex')

export const seedFiles = sdk.setupOnInit(async (effects, kind) => {
  const store = await storeJson
    .read(({ pocketIdRegistrationKey, signingKeys }) => ({
      pocketIdRegistrationKey,
      signingKeys,
    }))
    .once()
  await storeJson.merge(effects, {
    pocketIdRegistrationKey: store?.pocketIdRegistrationKey || newKey(),
    signingKeys: {
      documenso: store?.signingKeys.documenso || newKey(),
      docuseal: store?.signingKeys.docuseal || newKey(),
    },
    // A keep-data reinstall starts without the previous installation's tasks.
    ...(kind === 'install' && {
      pocketIdRequested: '',
      signingRequested: null,
    }),
  })
})
