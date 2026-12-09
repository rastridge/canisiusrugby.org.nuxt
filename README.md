# canisiusrugby.org

Canisius College Rugby Club site, built with **Nuxt 4** (Vue 3). The API that
used to be a separate Express app (`canisiusrugby.org.api`) now runs inside
this app as Nitro server routes under `/api`.

## Layout

```
app/                 Vue front end (client-rendered SPA, ssr: false)
  pages/             routes ([id].vue = dynamic param)
  layouts/           default, landing, splash, admin
  components/        shared components (auto-imported)
  services/          client API wrappers - $fetch('/api/...')
  stores/            Pinia stores
  middleware/        layout-auth.global.js: admin layout requires login
  composables/       usePerms, useDialog, getIdFromURL
server/              Nitro server
  api/<resource>/    one file per endpoint, e.g. news/[id].get.js
  services/          DB logic ported from the express API
  middleware/auth.js JWT check (public routes listed there)
  utils/             db pool, config, email, uploads
  assets/            server-only files (tracking pixel, label logo)
public/              static files (old-rosters, images, ...)
```

## Setup

Requires Node 20.19+.

```
npm install
cp .env.example .env     # fill in DB, JWT, email, twilio, file paths
npm run dev              # http://localhost:3000 (site + /api)
```

The `NUXT_*` variables in `.env.example` correspond one-to-one with the old
API's `.env` (`DB_HOST` → `NUXT_DB_HOST`, etc.). Reuse the same `JWT_SECRET`.

## Production

```
npm run build
node .output/server/index.mjs     # PORT / HOST env vars control the listener
```

`.output/` is self-contained (copy it to the server). In production `.env` is
not read automatically, so set the `NUXT_*` variables in the process
environment (e.g. via pm2/systemd), or run
`node --env-file=.env .output/server/index.mjs`.

This replaces both the static `dist/` upload and the separate API process.
Point the site's proxy at this Node server. Then update anything outside the
site that referenced `https://api.canisiusrugby.org/api`:

- the Twilio status callback (now `<NUXT_API_URL>/sms/MessageStatus`)
- tracking pixels in **already-sent** newsletters keep pointing at the old API
  host. Keep that host proxied to this server if old opens should still count.

## API

Endpoints are the same as the old express API, under `/api`, except
`/statss/*`, which is now `/api/stats/*`. Requests need
`Authorization: Bearer <token>` (from `POST /api/users/authenticate`) except
the public routes listed in `server/middleware/auth.js`.

## Supporting services

- Email: ElasticEmail (newsletters, ballots) and Dreamhost SMTP (notifications)
- Text messages: Twilio
