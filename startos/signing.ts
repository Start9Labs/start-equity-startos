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
    connectApp: documenso.connectApp,
    connectAppTask: documenso.connectAppTask,
  },
  docuseal: {
    title: 'DocuSeal',
    hostId: docusealHostId,
    internalPort: docusealPort,
    connectApp: docuseal.connectApp,
    connectAppTask: docuseal.connectAppTask,
  },
}

type ServiceId = keyof typeof signingServices

/** Where a service on this server answers, or null while it isn't installed. */
const serviceAddress = async (effects: T.Effects, packageId: ServiceId) => {
  const { hostId, internalPort } = signingServices[packageId]
  const address = await sdk.host
    .getBridgeAddress(effects, { packageId, hostId, internalPort, ssl: false })
    .const()
  return address ? `http://${address}` : null
}

/**
 * The selected service and `SIGNING_OTHERS`: local addresses by API key, null while unavailable.
 * StartEquity rejects the selected key in `SIGNING_OTHERS`.
 */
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
  if (!store) return { SIGNING_SERVICE: 'none' }
  const { signing, signingElsewhere, signingKeys } = store
  const primary =
    signingElsewhere ??
    (signing && {
      service: signing,
      address: await serviceAddress(effects, signing),
      apiKey: signingKeys[signing],
    })
  const others: Record<string, string | null> = {}
  for (const id of Object.keys(signingServices) as ServiceId[]) {
    const apiKey = signingKeys[id]
    if (apiKey && apiKey !== primary?.apiKey)
      others[apiKey] = await serviceAddress(effects, id)
  }
  return {
    SIGNING_SERVICE: primary?.service ?? 'none',
    ...(primary &&
      primary.address !== null && {
        SIGNING_ADDRESS: primary.address,
        SIGNING_API_KEY: primary.apiKey,
      }),
    SIGNING_OTHERS: JSON.stringify(others),
  }
}

const replayId = (packageId: string, actionId: string) =>
  `${packageId}:${actionId}`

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
  await sdk.action.clearTask(
    effects,
    ...Object.entries(signingServices)
      .filter(([id]) => id !== signing)
      .map(([id, { connectApp }]) => replayId(id, connectApp.id)),
  )
  if (signing === signingRequested) return
  if (signing) {
    const { connectApp, connectAppTask } = signingServices[signing]
    await sdk.action.createTask(effects, signing, connectApp, 'important', {
      ...connectAppTask(sdk.manifest.id, signingKeys[signing]),
      replayId: replayId(signing, connectApp.id),
      reason: i18n('Let StartEquity send agreements to sign and collect them.'),
    })
  }
  await storeJson.merge(
    effects,
    { signingRequested: signing },
    { allowWriteAfterConst: true },
  )
})
