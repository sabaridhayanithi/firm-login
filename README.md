# firm-login

A white-label login page that each business firm can customize without touching React code. Branding, copy, colors, and feature toggles live in JSON config files.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) for the default theme. Try example firms:

- [http://localhost:5173/?firm=acme](http://localhost:5173/?firm=acme)
- [http://localhost:5173/?firm=globex](http://localhost:5173/?firm=globex)

In development, use the **Preview branding** control (bottom-right) to switch firms.

## Customize for a new firm

1. Copy `src/config/firms/default.json` to `src/config/firms/your-firm.json`.
2. Edit name, tagline, colors, footer links, and feature flags.
3. Register the firm in `src/config/loadFirm.ts`:

   ```ts
   import yourFirmConfig from './firms/your-firm.json'

   const registry: Record<string, FirmConfig> = {
     // ...
     'your-firm': yourFirmConfig as FirmConfig,
   }
   ```

4. Optional: add a logo under `public/firms/` and set `"logo": "/firms/your-firm.svg"` in the JSON.

5. Share the login URL: `https://your-app.com/?firm=your-firm`

### Environment default

Copy `.env.example` to `.env` and set which firm loads when no query param is present:

```
VITE_DEFAULT_FIRM=acme
```

## Config reference

| Field | Description |
|-------|-------------|
| `id` | URL slug (`?firm=id`) |
| `name` | Heading on the login card |
| `tagline` | Subtitle under the name |
| `logo` | Path to image in `public/` |
| `colors` | CSS theme: primary, background, surface, text, border |
| `features` | Toggle remember-me, forgot password, sign-up |
| `footer` | Links and copyright line |
| `supportEmail` | Shown below the form |

## Wire up authentication

Replace the demo handler in `src/components/LoginPage.tsx` (`handleSubmit`) with your API call (OAuth, SAML redirect, or username/password endpoint).

## Build

```bash
npm run build
npm run preview
```

Static output is in `dist/` — deploy to any static host (S3, Netlify, Azure Static Web Apps, etc.).
