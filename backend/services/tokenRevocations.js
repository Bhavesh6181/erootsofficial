const crypto = require('node:crypto');
const mongoose = require('mongoose');

const collection = () => {
  if (!mongoose.connection.db || mongoose.connection.readyState !== 1) {
    throw new Error('Token revocation storage unavailable');
  }
  return mongoose.connection.db.collection('auth_token_revocations_v1');
};

const tokenDigest = token => crypto.createHash('sha256').update(token).digest('hex');

const ensureIndex = () => collection().createIndex(
  { expiresAt: 1 }, { expireAfterSeconds: 0, name: 'expiresAt_ttl' }
);

const isRevoked = async token => Boolean(await collection().findOne(
  { _id: tokenDigest(token) }, { projection: { _id: 1 } }
));

const revoke = async (token, claims) => {
  if (!Number.isFinite(claims.exp)) throw new Error('Token expiration is required');
  const expiresAt = new Date(claims.exp * 1000);
  if (!Number.isFinite(expiresAt.getTime())) throw new Error('Invalid token expiration');
  try {
    await collection().updateOne(
      { _id: tokenDigest(token) }, { $setOnInsert: { expiresAt } }, { upsert: true }
    );
  } catch (error) {
    // Concurrent logout of the same token can race the unique _id insert.
    if (error.code !== 11000) throw error;
  }
};

module.exports = { ensureIndex, isRevoked, revoke, tokenDigest };
