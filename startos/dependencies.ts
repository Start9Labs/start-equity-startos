import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { pocketIdPackage } from './init/pocketId'
import { sdk } from './sdk'

const pocketId = sdk.Dependency.optional(pocketIdPackage, {
  description: i18n(
    'Where your team signs in, when Configure Single Sign-On uses the Pocket ID on this server.',
  ),
  metadata: {
    title: 'Pocket ID',
    icon: 'https://raw.githubusercontent.com/Start9Labs/pocket-id-startos/295de4de684d3137ca327ec7aa02a480c6578e02/icon.svg',
  },
  versionRange: '>=3.2.0:4',
  kind: 'running',
  healthChecks: ['primary'],
  enabled: async ({ effects }) =>
    (await storeJson.read((s) => s.pocketId !== null).const(effects)) === true,
})

export const dependencies = sdk.Dependencies.of().addDependency(pocketId)
