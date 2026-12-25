import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { pocketIdPackage } from './init/pocketId'
import { sdk } from './sdk'
import { signingServices } from './signing'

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

const documenso = sdk.Dependency.optional('documenso', {
  description: i18n(
    'Where holders sign their agreements, when Configure Agreement Signing uses it.',
  ),
  metadata: {
    title: signingServices.documenso.title,
    icon: 'https://raw.githubusercontent.com/Start9Labs/documenso-startos/69d9b5b1b597d2323895c36729c49fa0e62f8ad7/icon.png',
  },
  versionRange: '>=2.23.1:1',
  kind: 'running',
  healthChecks: ['documenso'],
  enabled: async ({ effects }) =>
    (await storeJson.read((s) => s.signing === 'documenso').const(effects)) ===
    true,
})

const docuseal = sdk.Dependency.optional('docuseal', {
  description: i18n(
    'Where holders sign their agreements, when Configure Agreement Signing uses it.',
  ),
  metadata: {
    title: signingServices.docuseal.title,
    icon: 'https://raw.githubusercontent.com/Start9Labs/docuseal-startos/0d4cd95c5d96485e823489dd9b934756ea28d498/icon.svg',
  },
  versionRange: '>=3.4.4:1',
  kind: 'running',
  healthChecks: ['primary'],
  enabled: async ({ effects }) =>
    (await storeJson.read((s) => s.signing === 'docuseal').const(effects)) ===
    true,
})

export const dependencies = sdk.Dependencies.of()
  .addDependency(pocketId)
  .addDependency(documenso)
  .addDependency(docuseal)
