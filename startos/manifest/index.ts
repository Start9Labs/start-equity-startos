import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'start-equity',
  title: 'StartEquity',
  license: 'MIT',
  packageRepo: 'https://github.com/Start9Labs/start-equity-startos',
  upstreamRepo: 'https://github.com/Start9Labs/start-equity',
  marketingUrl: 'https://github.com/Start9Labs/start-equity',
  donationUrl: null,
  description: { short, long },
  volumes: ['main'],
  images: {
    'start-equity': {
      source: { dockerTag: 'ghcr.io/start9labs/start-equity:1.1.1' },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
