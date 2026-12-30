<!-- title -->

# you-mean

<!-- /title -->

<!-- badges -->

[![License: CC-BY-NC-SA-4.0](https://img.shields.io/badge/License-CC--BY--NC--SA--4.0-yellow.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode)
[![CI](https://github.com/kitschpatrol/you-mean/actions/workflows/ci.yml/badge.svg)](https://github.com/kitschpatrol/you-mean/actions/workflows/ci.yml)

<!-- /badges -->

<!-- description -->

**Imagine text through Google search suggestions.**

<!-- /description -->

## Overview

This is a service which generates text through Google Search's auto-complete algorithm. It was created in 2010.

It's implemented in TypeScript, and is exposed through a simple API service available through Cloudflare Workers. The service was ported from its original Python implementation (saved in `/Archive`) in March 2022.

It's referenced on Frontier Nerds at the following URLs:

- <https://frontiernerds.com/you-mean>
- <https://frontiernerds.com/projects/you-mean>

## Usage

### Via web API

Request

```sh
curl -s "https://frontiernerds.com/api/you-mean?text=what%20hath%20god%20wrought" | jq
```

Response:

```json
{
  "status": "success",
  "youSaid": "what hath god wrought",
  "youMeant": "what hath god wrought meaning"
}
```

The deployed Worker reports version info at `https://frontiernerds.com/api/you-mean/version.json`.

### As a Node library

_This package is not published to NPM, so module resolution is up to the user._

```ts
import { suggestify } from 'you-mean'

const transformedText = await suggestify('what do i really mean?')

console.log(transformedText)
```

### Deployment

The service deploys to Cloudflare Workers, serving the API at the `/api/you-mean` path. `cf deploy` bundles the shared logic in `src/index.ts` directly at deploy time. The separate `dist/` build (`pnpm run build`) exists only for consuming the package directly as a library.

```sh
pnpm run release
```

The `release` script bumps and commits the version, builds, and then runs `cf deploy`.

The service deploys as a single Cloudflare Worker, bundled from the entry point in `cloudflare/worker.ts`.

Rather than hosting anything on a `workers.dev` subdomain, the worker is attached to the `frontiernerds.com/api/you-mean*` route in `cloudflare.config.ts`.

Deploying requires Cloudflare credentials for the account that owns the `frontiernerds.com` zone, and the zone's DNS record must be proxied (orange cloud) for the route to take effect. `cf` resolves the zone from the route's hostname at deploy time. Local development: `pnpm run dev`.

<!-- license -->

## License

[CC-BY-NC-SA-4.0](license.txt) © [Eric Mika](https://ericmika.com)

<!-- /license -->
