import { useEffect } from 'react'
import type { FirmConfig } from '../types/firm'

export function useFirmTheme(firm: FirmConfig) {
  useEffect(() => {
    const root = document.documentElement
    const { colors } = firm

    root.style.setProperty('--firm-primary', colors.primary)
    root.style.setProperty('--firm-primary-hover', colors.primaryHover)
    root.style.setProperty('--firm-bg', colors.background)
    root.style.setProperty('--firm-surface', colors.surface)
    root.style.setProperty('--firm-text', colors.text)
    root.style.setProperty('--firm-text-muted', colors.textMuted)
    root.style.setProperty('--firm-border', colors.border)
    root.style.setProperty('--firm-error', colors.error ?? '#dc2626')

    document.title = `Sign in — ${firm.name}`

    return () => {
      ;[
        '--firm-primary',
        '--firm-primary-hover',
        '--firm-bg',
        '--firm-surface',
        '--firm-text',
        '--firm-text-muted',
        '--firm-border',
        '--firm-error',
      ].forEach((prop) => root.style.removeProperty(prop))
    }
  }, [firm])
}
