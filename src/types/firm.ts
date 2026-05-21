export interface FirmColors {
  primary: string
  primaryHover: string
  background: string
  surface: string
  text: string
  textMuted: string
  border: string
  error?: string
}

export interface FirmFeatures {
  showRememberMe: boolean
  showForgotPassword: boolean
  showSignUp: boolean
}

export interface FirmFooterLink {
  label: string
  href: string
}

export interface FirmConfig {
  id: string
  name: string
  tagline: string
  logo?: string
  logoAlt?: string
  colors: FirmColors
  features: FirmFeatures
  signUpLabel?: string
  signUpHref?: string
  forgotPasswordHref?: string
  footer?: {
    links?: FirmFooterLink[]
    copyright?: string
  }
  supportEmail?: string
}
