# Zoho Catalyst deployment

The frontend is a Vite React app on **Catalyst Slate**. The Express API runs on **AppSail**, with MongoDB as its persistent database. Development and Production must have separate configuration and database access.

## Configure the API

Set these variables in the AppSail environment for the target deployment. Keep credentials in Catalyst's environment configuration or a secret manager.

| Variable | Value |
| --- | --- |
| `NODE_ENV` | `production` |
| `MONGODB_URI` | Target MongoDB connection string with restricted credentials and network access |
| `JWT_SECRET` | Unique cryptographically random secret of at least 32 characters |
| `CLIENT_URL` | HTTPS Slate or custom domain origin, without a path |
| `CORS_ORIGIN` | Comma-separated additional HTTPS origins, without paths or trailing slashes |
| `ADMIN_EMAIL` | Existing administrator's email |
| `ENABLE_ADMIN_BOOTSTRAP`, `ENABLE_TEST_ROUTES` | `false` |
| `ENABLED_PAYMENT_METHODS` | `COD` unless another method is fully integrated |

Set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` and `GOOGLE_CALLBACK_URL` together to enable Google sign-in. The callback must be the public API origin followed by `/api/auth/google/callback`. Register that exact URI in Google Cloud. Leave all three unset to disable Google sign-in.

For admin password reset and email delivery, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `EMAIL_FROM`. Verify delivery in the target environment. Set `ENABLE_GOOGLE_ADMIN_LINKING` only when the intended existing administrator is eligible for linking.

AppSail injects `X_ZOHO_CATALYST_LISTEN_PORT`. The API binds to it on all interfaces. Configure the readiness check as `/api/health`; `/api/live` only checks the process.

The API handles CORS by default. Set `CORS_PLATFORM_MANAGED=true` only if the proxy already supplies the complete CORS headers, including preflight and the exact allowed origins. Test browser requests after mapping a custom domain.

## Configure Slate

Link the existing `frontend` directory to the intended Slate app. Use Node 22, install with `npm ci`, build with `npm run build`, and publish `dist`. Set `VITE_API_URL` to the target AppSail HTTPS endpoint including `/api`. Set `VITE_ENABLE_DEMO_FALLBACKS=false` and `VITE_ENABLED_PAYMENT_METHODS=COD`. Vite embeds these values at build time, so rebuild after changing them. Never put secrets in `VITE_*` variables.

Verify direct navigation and refresh on `/services`, `/projects`, `/store`, `/contact`, and `/auth/callback`. Configure the hosting fallback to `index.html` for client-side routes if necessary.

## Validate and deploy

1. Run `npm ci` and `npm test` in `backend`. The isolated MongoDB integration test runs only when `TEST_MONGODB_URI` points to a local loopback test server. Use a disposable database.
2. Run `npm ci` and `npm run build` in `frontend` with the target `VITE_API_URL` set.
3. Deploy to Catalyst Development first. Test the API readiness endpoint, login, Google OAuth, password reset, contact and feedback submissions, store browsing, and checkout using test data.
4. Configure the Production environment separately, deploy or promote only after staging passes, then repeat the smoke tests. Configure backups, monitoring and rate limiting at the platform edge.

The checked-in Catalyst pipelines validate the `Zoho-compatibility` branch. Deployment is intentionally manual until environment-specific secrets and the release process are configured. A linked CLI AppSail deployment can replace console environment variables, so verify the complete target configuration before deploying.

For a CLI build, supply the target variables securely to the current process and run `node backend/scripts/prepare-zoho.cjs`. It creates a private directory under `.zoho-build` containing the API source and a complete `app-config.json` with the supplied settings. This directory contains secrets. Do not commit, upload to unrelated services, or share it. Use its absolute path as the AppSail build path and remove the directory securely after deployment. Configure any additional environment variables in the generated configuration before deploying.

## References

- [AppSail configuration](https://docs.catalyst.zoho.com/en/serverless/help/appsail/appsail-configurations/)
- [AppSail listening port](https://docs.catalyst.zoho.com/en/faq/serverless/appsail-execution-failed/)
- [Slate deployment](https://docs.catalyst.zoho.com/en/cli/v1/deploy-resources/deploy-to-slate/)
- [Slate environment variables](https://docs.catalyst.zoho.com/en/slate/help/environment-variables/)
