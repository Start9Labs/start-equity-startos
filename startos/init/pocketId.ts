import { createHash } from 'node:crypto'
// ncc bundles the icon only when these come from 'fs' and 'path'.
import { readFileSync } from 'fs'
import { join } from 'path'
import {
  registerApp,
  registerAppTask,
} from 'pocket-id-startos/startos/actions/registerApp'
import { tryUnregisterApp } from 'pocket-id-startos/startos/actions/unregisterApp'
import { httpInterfaceId } from 'pocket-id-startos/startos/utils'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { readPublicOrigin } from '../primaryUrl'
import { sdk } from '../sdk'
import { oidcPaths, pocketIdGroups, uiPort } from '../utils'

export const pocketIdPackage = 'pocket-id'
const replayId = `${pocketIdPackage}:${registerApp.id}`
const logo = readFileSync(join(__dirname, '../../icon.svg'), 'utf8')
const fingerprint = (request: object) =>
  createHash('sha256').update(JSON.stringify(request)).digest('hex')

export const syncPocketId = sdk.setupOnInit(async (effects) => {
  const store = await storeJson
    .read(({ pocketId, pocketIdRegistrationKey, pocketIdRequested }) => ({
      pocketId,
      pocketIdRegistrationKey,
      pocketIdRequested,
    }))
    .const(effects)
  const pocketId = store?.pocketId
  if (!pocketId) return sdk.action.clearTask(effects, replayId)

  const iface = await effects.getServiceInterface({
    packageId: pocketIdPackage,
    serviceInterfaceId: httpInterfaceId,
    callback: () => effects.constRetry?.(),
  })
  // An unavailable address keeps the last issuer.
  const issuer = iface?.preferredLauncherAddress
    ? new URL(iface.preferredLauncherAddress).origin
    : null
  if (issuer && issuer !== pocketId.issuer) {
    await storeJson.update(
      effects,
      (current) =>
        current?.pocketId?.issuer === pocketId.issuer
          ? { ...current, pocketId: { ...current.pocketId, issuer } }
          : null,
      { allowWriteAfterConst: true },
    )
    return
  }

  const origin = await readPublicOrigin(effects).const()
  const bridge = await sdk.host
    .getBridgeAddress(effects, {
      packageId: sdk.manifest.id,
      hostId: 'ui',
      internalPort: uiPort,
      ssl: false,
    })
    .const()
  if (!pocketId.issuer || !store.pocketIdRegistrationKey || !origin || !bridge)
    return

  const request = {
    name: sdk.manifest.title,
    registrationKey: store.pocketIdRegistrationKey,
    secret: pocketId.clientSecret,
    pkce: true,
    callbackUrls: [`${origin}${oidcPaths.callback}`],
    logoutCallbackUrls: [],
    backchannelLogoutUrl: `http://${bridge}${oidcPaths.backchannelLogout}`,
    launchUrl: origin,
    scimEndpoint: null,
    scimToken: null,
    groups: Object.values(pocketIdGroups.own),
    sharedGroups: [pocketIdGroups.sharedAdmins],
  } satisfies Parameters<typeof registerAppTask>[1]
  // Pocket ID keeps a logo it already has, so a new icon alone needs no task.
  const requested = fingerprint(request)
  // Pocket ID reports no saved input to satisfy a recreated task.
  if (requested === store.pocketIdRequested) return
  // Fingerprints saved by earlier versions include the logo.
  if (fingerprint({ ...request, logo }) !== store.pocketIdRequested)
    await sdk.action.createTask(
      effects,
      pocketIdPackage,
      registerApp,
      'important',
      {
        ...registerAppTask(sdk.manifest.id, { ...request, logo }),
        replayId,
        reason: i18n(
          'Register StartEquity with Pocket ID, so your team can sign in with the groups that give their roles.',
        ),
      },
    )
  await storeJson.update(
    effects,
    (current) =>
      current && current.pocketIdRequested === store.pocketIdRequested
        ? { ...current, pocketIdRequested: requested }
        : null,
    { allowWriteAfterConst: true },
  )
})

export const unregisterPocketId = sdk.setupOnUninit(async (effects, target) => {
  if (target !== null) return
  const key = await storeJson
    .read((s) => s.pocketId && s.pocketIdRegistrationKey)
    .once()
  if (key) await tryUnregisterApp(effects, key)
})
