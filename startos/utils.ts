import { appClientId } from 'pocket-id-startos/startos/actions/registerApp'
import { sdk } from './sdk'

export const uiPort = 3000
export const adminUsername = 'admin'
// Install leaves the volume root-owned; the image runs as `node`.
export const chownCommand: [string, ...string[]] = [
  'chown',
  '-R',
  'node:node',
  '/data',
]

export const mounts = sdk.Mounts.of().mountVolume({
  volume: sdk.volumes.main,
  subpath: null,
  mountpoint: '/data',
  readonly: false,
})

export function parseHttpsUrl(value: string | null) {
  if (!value) return null
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url : null
  } catch {
    return null
  }
}

export const oidcPaths = {
  callback: '/_api/auth/sso/callback',
  backchannelLogout: '/_api/auth/sso/backchannel',
}

// An empty environment value restores StartEquity’s default grants.
export const oidcGroupEnv = (groups: readonly string[]) =>
  groups.join(',') || ','

/**
 * StartEquity's groups in the Pocket ID on this server. Pocket ID names its own
 * ones `start-equity--<name>`, shown as `StartEquity: <friendly name>`.
 */
export const pocketIdGroups = {
  own: {
    admin: { name: 'admin', friendlyName: 'Admin' },
    viewer: { name: 'viewer', friendlyName: 'Viewer' },
  },
  sharedAdmins: 'admins',
}
const ownGroup = (name: string) => `${sdk.manifest.id}--${name}`

/** The provider settings StartEquity runs with: the Pocket ID on this server, or the configured provider. */
export const oidcSettings = <Provider>({
  pocketId,
  sso,
}: {
  pocketId: { issuer: string; clientSecret: string } | null
  sso: Provider | null
}) =>
  pocketId
    ? pocketId.issuer
      ? {
          issuer: pocketId.issuer,
          clientId: appClientId(sdk.manifest.id),
          clientSecret: pocketId.clientSecret,
          tokenEndpointAuthMethod: 'client_secret_basic' as const,
          name: 'Pocket ID',
          adminGroups: [
            ownGroup(pocketIdGroups.own.admin.name),
            pocketIdGroups.sharedAdmins,
          ],
          viewerGroups: [ownGroup(pocketIdGroups.own.viewer.name)],
        }
      : null
    : sso
