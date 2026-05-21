import { useState } from 'react'
import type { FormEvent } from 'react'
import type { FirmConfig } from '../types/firm'
import './LoginPage.css'

interface LoginPageProps {
  firm: FirmConfig
  onFirmChange?: (firmId: string) => void
  showFirmSwitcher?: boolean
  firmIds?: string[]
}

export function LoginPage({
  firm,
  onFirmChange,
  showFirmSwitcher = false,
  firmIds = [],
}: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      console.info('[firm-login] demo sign-in', {
        firm: firm.id,
        email: email.trim(),
        remember,
      })
      alert(
        `Demo sign-in for ${firm.name}\n\nWire this handler to your auth API in src/components/LoginPage.tsx`,
      )
    }, 600)
  }

  return (
    <div className="login-layout">
      <main className="login-card" aria-labelledby="login-heading">
        <header className="login-header">
          {firm.logo ? (
            <img
              className="login-logo"
              src={firm.logo}
              alt={firm.logoAlt ?? `${firm.name} logo`}
              width={48}
              height={48}
            />
          ) : (
            <div className="login-logo-fallback" aria-hidden="true">
              {firm.name.charAt(0)}
            </div>
          )}
          <div className="login-header-text">
            <h1 id="login-heading">{firm.name}</h1>
            <p className="login-tagline">{firm.tagline}</p>
          </div>
        </header>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <label className="login-field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              autoComplete="username"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
            />
          </label>

          <label className="login-field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
            />
          </label>

          {(firm.features.showRememberMe || firm.features.showForgotPassword) && (
            <div className="login-row">
              {firm.features.showRememberMe && (
                <label className="login-checkbox">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    disabled={submitting}
                  />
                  <span>Remember me</span>
                </label>
              )}
              {firm.features.showForgotPassword && firm.forgotPasswordHref && (
                <a className="login-link" href={firm.forgotPasswordHref}>
                  Forgot password?
                </a>
              )}
            </div>
          )}

          <button type="submit" className="login-submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>

          {firm.features.showSignUp && firm.signUpHref && (
            <p className="login-signup">
              {firm.signUpLabel ?? 'Need an account?'}{' '}
              <a className="login-link" href={firm.signUpHref}>
                Sign up
              </a>
            </p>
          )}
        </form>

        {firm.supportEmail && (
          <p className="login-support">
            Need help?{' '}
            <a className="login-link" href={`mailto:${firm.supportEmail}`}>
              {firm.supportEmail}
            </a>
          </p>
        )}
      </main>

      {firm.footer && (
        <footer className="login-footer">
          {firm.footer.links && firm.footer.links.length > 0 && (
            <nav className="login-footer-links" aria-label="Footer">
              {firm.footer.links.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          )}
          {firm.footer.copyright && (
            <p className="login-footer-copy">{firm.footer.copyright}</p>
          )}
        </footer>
      )}

      {showFirmSwitcher && onFirmChange && firmIds.length > 0 && (
        <div className="login-preview">
          <label htmlFor="firm-preview">Preview branding</label>
          <select
            id="firm-preview"
            value={firm.id}
            onChange={(e) => onFirmChange(e.target.value)}
          >
            {firmIds.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  )
}
