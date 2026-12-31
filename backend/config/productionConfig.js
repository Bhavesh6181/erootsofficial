// Accept legacy bare DNS names as HTTPS origins, without permitting paths,
// credentials, wildcards, or insecure schemes.
function normalizeOrigin(value) {
  const raw = value.trim();
  const candidate = /^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/i.test(raw) && raw.includes('.')
    ? `https://${raw}` : raw;
  try {
    const url = new URL(candidate);
    if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' ||
        url.search || url.hash || /^(localhost|127\.|\[::1\])/.test(url.hostname)) return null;
    return url.origin;
  } catch { return null; }
}

// Validate configuration before accepting traffic. Never include values in errors.
function validateProductionConfig(env) {
  if (env.NODE_ENV !== 'production') return;
  const fail = name => { throw new Error('Invalid or missing production setting: ' + name); };
  const httpsUrl = (name, originOnly = false) => {
    let url;
    try { url = new URL(env[name]); } catch { fail(name); }
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash ||
        (originOnly && url.pathname !== '/') || /^(localhost|127\.|\[::1\])/.test(url.hostname)) fail(name);
    return url;
  };
  if (!/^mongodb(\+srv)?:\/\//.test(env.MONGODB_URI || '')) fail('MONGODB_URI');
  if (!env.JWT_SECRET || env.JWT_SECRET.length < 32 || /replace-with|your_super/i.test(env.JWT_SECRET)) fail('JWT_SECRET');
  httpsUrl('CLIENT_URL', true);
  for (const origin of (env.CORS_ORIGIN || '').split(',').map(value => value.trim()).filter(Boolean)) {
    if (!normalizeOrigin(origin)) fail('CORS_ORIGIN');
  }
  const google = [env.GOOGLE_CLIENT_ID, env.GOOGLE_CLIENT_SECRET, env.GOOGLE_CALLBACK_URL];
  if (google.some(Boolean)) {
    if (!google.every(Boolean)) fail('GOOGLE OAuth configuration');
    const callback = httpsUrl('GOOGLE_CALLBACK_URL');
    if (callback.pathname !== '/api/auth/google/callback') fail('GOOGLE_CALLBACK_URL');
  }
  if (env.ENABLE_TEST_ROUTES === 'true' || env.ENABLE_ADMIN_BOOTSTRAP === 'true') {
    fail('test/bootstrap flags');
  }
}

module.exports = { validateProductionConfig, normalizeOrigin };
