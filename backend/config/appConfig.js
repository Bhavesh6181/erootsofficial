const normalizeEmail = (value = '') => String(value).trim().toLowerCase();

const isGoogleAuthConfigured = () => {
  if (process.env.NODE_ENV === 'production') {
    try {
      const callback = new URL(process.env.GOOGLE_CALLBACK_URL);
      const client = new URL(process.env.CLIENT_URL);
      if (callback.protocol !== 'https:' || callback.pathname !== '/api/auth/google/callback' ||
          callback.search || callback.hash || client.protocol !== 'https:' ||
          client.username || client.password || callback.username || callback.password) return false;
    } catch { return false; }
  }
  return Boolean(
    process.env.GOOGLE_CLIENT_ID &&
    process.env.GOOGLE_CLIENT_SECRET &&
    process.env.GOOGLE_CLIENT_ID !== 'your_google_client_id_here'
  );
};

const getConfiguredAdminEmail = () => {
  return normalizeEmail(process.env.ADMIN_EMAIL || '');
};

const isConfiguredAdminEmail = (email) => {
  return Boolean(getConfiguredAdminEmail()) && normalizeEmail(email) === getConfiguredAdminEmail();
};

const canLinkGoogleAdmin = (user, email, claims = {}) => {
  const authoritative = email.endsWith('@gmail.com') ||
    (typeof claims.hd === 'string' && email.endsWith('@' + claims.hd.toLowerCase()));
  return process.env.ENABLE_GOOGLE_ADMIN_LINKING === 'true' &&
    user?.role === 'admin' && !user.googleId &&
    isConfiguredAdminEmail(email) && normalizeEmail(user.email) === email && authoritative;
};

const getRoleForEmail = (email, fallbackRole = 'user') => {
  return isConfiguredAdminEmail(email) ? 'admin' : fallbackRole;
};

const getClientUrl = () => {
  if (process.env.CLIENT_URL && process.env.CLIENT_URL.trim()) {
    return process.env.CLIENT_URL.trim();
  }

  const configuredOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  const preferredOrigin = configuredOrigins.find((origin) => !/localhost|127\.0\.0\.1/i.test(origin))
    || configuredOrigins[0];

  return preferredOrigin || 'http://localhost:5173';
};

module.exports = {
  normalizeEmail,
  isGoogleAuthConfigured,
  getConfiguredAdminEmail,
  isConfiguredAdminEmail,
  canLinkGoogleAdmin,
  getRoleForEmail,
  getClientUrl,
};
