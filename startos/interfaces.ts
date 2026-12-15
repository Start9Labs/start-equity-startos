import { i18n } from './i18n'
import { readPublicOrigin } from './primaryUrl'
import { sdk } from './sdk'
import { uiPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const ui = sdk.createInterface(effects, {
    name: i18n('Web UI'),
    id: 'ui',
    description: i18n('The StartEquity web interface'),
    type: 'ui',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
    preferredLauncherAddress: await readPublicOrigin(effects).const(),
  })

  return [
    await (
      await sdk.MultiHost.of(effects, 'ui').bindPort(uiPort, {
        protocol: 'http',
        preferredExternalPort: 80,
      })
    ).export([ui]),
  ]
})
