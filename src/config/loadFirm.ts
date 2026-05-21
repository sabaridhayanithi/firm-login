import type { FirmConfig } from '../types/firm'
import defaultConfig from './firms/default.json'
import acmeConfig from './firms/acme.json'
import globexConfig from './firms/globex.json'

const registry: Record<string, FirmConfig> = {
  default: defaultConfig as FirmConfig,
  acme: acmeConfig as FirmConfig,
  globex: globexConfig as FirmConfig,
}

export const firmIds = Object.keys(registry)

export function getFirmConfig(id: string): FirmConfig {
  return registry[id] ?? registry.default
}

export function resolveFirmId(): string {
  const params = new URLSearchParams(window.location.search)
  const fromQuery = params.get('firm')?.trim().toLowerCase()
  if (fromQuery && registry[fromQuery]) {
    return fromQuery
  }

  const fromEnv = import.meta.env.VITE_DEFAULT_FIRM?.trim().toLowerCase()
  if (fromEnv && registry[fromEnv]) {
    return fromEnv
  }

  return 'default'
}

export function resolveFirmConfig(): FirmConfig {
  return getFirmConfig(resolveFirmId())
}
