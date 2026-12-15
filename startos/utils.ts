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

// An empty environment value restores StartEquity’s default grants.
export const oidcGroupEnv = (groups: readonly string[]) =>
  groups.join(',') || ','
