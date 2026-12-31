# Google admin sign-in

1. Create a Google OAuth web application and configure its authorized redirect URI to match `GOOGLE_CALLBACK_URL` exactly, for example `http://localhost:5000/api/auth/google/callback`.
2. Set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL` and `CLIENT_URL` in the backend environment. Use HTTPS URLs in production.
3. Set `ADMIN_EMAIL` to the email of the existing admin account and its Google identity. Set `ENABLE_GOOGLE_ADMIN_LINKING=true` to permit the first sign-in to link that account.
4. Restart the backend and open the admin login. Select **Sign in with Google** using that account.

Linking requires a verified Google identity for a Gmail or Google Workspace address. Other existing email collisions remain blocked. The local password remains available.

Password-reset emails separately require SMTP credentials as described in `.env.example`.
