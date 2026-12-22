# Self-hosted Chitchat backend

This is the Chitchat backend for the self-hosted Bonobo Senate dev backend (`https://dev-site.bonobo-senate.com`). It runs the same Convex code as the cloud backend, in Docker on this PC. The cloud Chitchat (`exuberant-hippopotamus-790`) is not touched.

| What | Value |
| --- | --- |
| Backend ports (this PC only) | `127.0.0.1:3220` (API), `127.0.0.1:3221` (HTTP actions) |
| Public hosts (Cloudflare tunnel `bonobo-chitchat-dev`) | `https://dev-chitchat-api.bonobo-senate.com`, `https://dev-chitchat-site.bonobo-senate.com` |
| Docker volume | `bonobo-chitchat-convex-data` |
| Secrets file | `.env.self-hosted.local` in the repo root (ignored by git) |

The page finds this backend through `src/hosts.json`, by the host it runs in. One published plugin version serves every host.

The table shows the first PC. The laptop rt0 uses the tunnel `bonobo-chitchat-laptop-rt0` with `https://laptop-rt0-chitchat-api.bonobo-senate.com` and `https://laptop-rt0-chitchat-site.bonobo-senate.com`, for the host `https://laptop-rt0-site.bonobo-senate.com`. Its `.env.self-hosted.local` sets `CHITCHAT_API_URL` and `CHITCHAT_SITE_URL`. The compose file uses the first PC's names when they are missing.

## Start and stop

Run from the repo root:

```powershell
docker compose -f self-hosted/docker-compose.yml --env-file .env.self-hosted.local up -d
docker compose -f self-hosted/docker-compose.yml --env-file .env.self-hosted.local down
```

`down` keeps the data volume. Check the hosts with `curl https://dev-chitchat-api.bonobo-senate.com/version`.

## Deploy the Convex code

```powershell
vp env exec pnpm exec convex deploy --env-file .env.self-hosted.local -y
```

Use `deploy`, not `dev --once`. `convex dev` rewrites `.env.local` with the self-hosted URLs and drops `CONVEX_DEPLOYMENT`, so the next plain command no longer targets the cloud backend.

## Environment

Set with `convex env set --env-file .env.self-hosted.local`. The values live in `.env.self-hosted.local`:

- `PRESS_HTTP_URL`: `https://dev-site.bonobo-senate.com`.
- `PRESS_CHITCHAT_SERVICE_SECRET`: the exchange secret of the `chitchat` service registration on the self-hosted Bonobo Senate backend. Rotating the registration shows a new secret once; set it here again at once.
- `CHITCHAT_GRANT_ENCRYPTION_KEY`: its own key, not the cloud one.

After the self-hosted Bonobo Senate data is replaced with a fresh cloud export, its service registrations hold the cloud secret hashes. The re-sync script in the Bonobo Senate repo (`packages/app/convex-self-hosted/`) rotates the registration, sets the new secret here, and empties this backend.

## Access notices

The manifest has one `serviceEventsUrl`, and it names the cloud backend. The self-hosted Bonobo Senate backend lists the cloud Chitchat hosts in `MCP_DENIED_HOSTS`, so it never sends notices there. This backend learns access changes at its next login lease instead. Tests of revocation while the page is closed need per-host notice URLs, which are planned.
