# Updating the upstream version

StartEquity is the published image `ghcr.io/start9labs/start-equity`, built by the upstream repo's CI. Pushing a `v<version>` tag there publishes `:<version>`; `:latest` follows upstream `master` and is never pinned.

## Determining the upstream version

The pin is `images['start-equity'].source.dockerTag` in `startos/manifest/index.ts`. The latest release is the newest `v*` tag on the upstream repo:

```sh
gh api repos/Start9Labs/start-equity/tags --jq '.[].name' | grep '^v' | sort -V | tail -1
```

Confirm the image exists before bumping: `docker manifest inspect ghcr.io/start9labs/start-equity:<version>`.

## Applying the bump

Set `dockerTag` to `ghcr.io/start9labs/start-equity:<version>`, without the tag's `v`, and set `version` in `startos/versions/current.ts` to `<version>:0`.
