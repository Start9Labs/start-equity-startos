import * as documenso from 'documenso-startos/startos/actions/connectApp'
import {
  uiHostId as documensoHostId,
  uiPort as documensoPort,
} from 'documenso-startos/startos/utils'
import * as docuseal from 'docuseal-startos/startos/actions/connectApp'
import {
  uiHostId as docusealHostId,
  uiPort as docusealPort,
} from 'docuseal-startos/startos/utils'
import type { T } from '@start9labs/start-sdk'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'

/** The services that can collect signatures, by package ID, which is also StartEquity's name for each. */
export const signingServices = {
  documenso: {
    title: 'Documenso',
    hostId: documensoHostId,
    internalPort: documensoPort,
  },
  docuseal: {
    title: 'DocuSeal',
    hostId: docusealHostId,
    internalPort: docusealPort,
  },
}

/** Tells StartEquity which service to use, or that the chosen one isn't installed yet. */
export async function signingEnv(
  effects: T.Effects,
): Promise<Record<string, string>> {
  const store = await storeJson
    .read(({ signing, signingElsewhere, signingKeys }) => ({
      signing,
      signingElsewhere,
      signingKeys,
    }))
    .const(effects)
  if (store?.signingElsewhere) {
    const { service, address, apiKey } = store.signingElsewhere
    return {
      SIGNING_SERVICE: service,
      SIGNING_ADDRESS: address,
      SIGNING_API_KEY: apiKey,
    }
  }
  if (!store?.signing) return { SIGNING_SERVICE: 'none' }
  const { hostId, internalPort } = signingServices[store.signing]
  const address = await sdk.host
    .getBridgeAddress(effects, {
      packageId: store.signing,
      hostId,
      internalPort,
      ssl: false,
    })
    .const()
  return {
    SIGNING_SERVICE: store.signing,
    ...(address && {
      SIGNING_ADDRESS: `http://${address}`,
      SIGNING_API_KEY: store.signingKeys[store.signing],
    }),
  }
}

const replayIds = {
  documenso: `documenso:${documenso.connectApp.id}`,
  docuseal: `docuseal:${docuseal.connectApp.id}`,
}

/** Asks the chosen service on this server to accept StartEquity's key. */
export const syncSigning = sdk.setupOnInit(async (effects) => {
  const store = await storeJson
    .read(({ signing, signingKeys, signingRequested }) => ({
      signing,
      signingKeys,
      signingRequested,
    }))
    .const(effects)
  if (!store) return
  const { signing, signingKeys, signingRequested } = store
  if (signing !== 'documenso')
    await sdk.action.clearTask(effects, replayIds.documenso)
  if (signing !== 'docuseal')
    await sdk.action.clearTask(effects, replayIds.docuseal)
  if (signing === signingRequested) return
  if (signing) {
    const key = signingKeys[signing]
    const reason = i18n(
      'Let StartEquity send agreements to sign and collect them.',
    )
    if (signing === 'documenso')
      await sdk.action.createTask(
        effects,
        signing,
        documenso.connectApp,
        'important',
        {
          ...documenso.connectAppTask(sdk.manifest.id, key),
          replayId: replayIds.documenso,
          reason,
        },
      )
    else
      await sdk.action.createTask(
        effects,
        signing,
        docuseal.connectApp,
        'important',
        {
          ...docuseal.connectAppTask(sdk.manifest.id, key),
          replayId: replayIds.docuseal,
          reason,
        },
      )
  }
  await storeJson.merge(
    effects,
    { signingRequested: signing },
    { allowWriteAfterConst: true },
  )
})
