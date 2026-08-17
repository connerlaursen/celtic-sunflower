# The Celtic Sunflower

The public website for The Celtic Sunflower, an independent gift shop in Ocean
Shores, Washington. The site includes responsive home, gallery, and about pages,
plus a protected shopkeeper area for changing store hours and the closure banner.

## Technology

- Next.js-compatible React UI powered by [vinext](https://github.com/cloudflare/vinext)
- TypeScript and CSS
- Cloudflare Workers and Workers Assets
- Cloudflare D1 for editable shop settings
- Cloudflare Access one-time PIN authentication for `/admin`

## Local development

Node.js `>=22.13.0` is required.

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and provide the Cloudflare Access values when
testing authenticated shopkeeper routes. The two authorized shopkeeper emails
are configured in `ADMIN_EMAILS`.

## Validation and deployment

```bash
npm test
npm run deploy
```

`wrangler.jsonc` defines the Worker, static assets, D1 binding, and non-secret
environment variables. Before enabling the shopkeeper page, create a Cloudflare
Access self-hosted application for `thecelticsunflower.com/admin*`, allow only
the two shopkeeper email addresses, and add these Worker variables:

- `TEAM_DOMAIN`: the Access team domain, such as
  `https://example.cloudflareaccess.com`
- `POLICY_AUD`: the Access application's audience tag

The application validates the Access JWT and repeats the email allowlist check
on the server before accepting changes. Public visitors can read store settings
from `/api/shop`; writes use the protected `/admin/api/shop` route.
