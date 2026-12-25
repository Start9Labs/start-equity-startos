import {
  uiHostId as documensoHostId,
  uiPort as documensoPort,
} from 'documenso-startos/startos/utils'
import {
  uiHostId as docusealHostId,
  uiPort as docusealPort,
} from 'docuseal-startos/startos/utils'
import type { T } from '@start9labs/start-sdk'
import { storeJson } from './fileModels/store.json'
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

/** A connected signing service must keep its data across address changes. */
export async function signingEnv(
  effects: T.Effects,
): Promise<Record<string, string>> {
  const signing = await storeJson.read((s) => s.signing).const(effects)
  if (!signing) return {}
  const { hostId, internalPort } = signingServices[signing]
  const address = await sdk.host
    .getBridgeAddress(effects, {
      packageId: signing,
      hostId,
      internalPort,
      ssl: false,
    })
    .const()
  return address
    ? { SIGNING_SERVICE: signing, SIGNING_ADDRESS: `http://${address}` }
    : {}
}
