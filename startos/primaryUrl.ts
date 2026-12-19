import { type T, utils } from '@start9labs/start-sdk'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { parseHttpsUrl } from './utils'

export const primaryUrl = sdk.setupPrimaryUrl({
  id: 'set-primary-url',
  hostId: 'ui',
  interfaceId: 'ui',
  metadata: {
    name: i18n('Set Primary URL'),
    description: i18n(
      'Choose the address StartEquity uses for emailed sign-in links, password resets, requests to accept a security, and single sign-on.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  field: {
    name: i18n('Primary URL'),
    description: i18n(
      'Pick the address the people you email use to reach StartEquity. Only HTTPS addresses are offered.',
    ),
  },
  get: storeJson.read((s) => s.primaryUrl),
  set: (effects, url) => storeJson.merge(effects, { primaryUrl: url }),
  filter: { kind: ['domain', 'mdns'] },
  ssl: true,
})

export const readPublicOrigin = (effects: T.Effects) =>
  utils.Watchable.combine(
    effects,
    [primaryUrl.bestUsable(effects)],
    ([url]) => parseHttpsUrl(url)?.origin ?? null,
  )
