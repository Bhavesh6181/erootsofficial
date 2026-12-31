const express = require('express');
const crypto = require('node:crypto');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');
const User = require('../models/User');
const { normalizeEmail, isConfiguredAdminEmail, getClientUrl } = require('../config/appConfig');

const router = express.Router();
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === 'production' ? 10 : 50,
  standardHeaders: true,
  legacyHeaders: false,
});
const digest = token => crypto.createHash('sha256').update(token).digest('hex');
const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER || process.env.SMTP_EMAIL;
const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS || process.env.EMAIL_PASSWORD || process.env.SMTP_PASSWORD;

async function sendReset(email) {
  if (!smtpUser || !smtpPass) return;
  const user = await User.findOne({ email, authProvider: 'local' });
  if (!user || (user.role !== 'admin' && !isConfiguredAdminEmail(user.email))) return;
  const token = crypto.randomBytes(32).toString('hex');
  const hash = digest(token);
  await User.updateOne({ _id: user._id }, {
    $set: { resetTokenHash: hash, resetExpiresAt: new Date(Date.now() + 30 * 60 * 1000) },
  });
  try {
    const base = getClientUrl().replace(/\/$/, '');
    const link = `${base}/reset-admin-password#token=${token}`;
    const port = Number(process.env.SMTP_PORT || 587);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port, secure: port === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });
    await transport.sendMail({
      from: process.env.EMAIL_FROM || smtpUser,
      to: user.email,
      subject: 'Reset your Eroots admin password',
      text: `A password reset was requested for your Eroots admin account. This link expires in 30 minutes.\n\n${link}\n\nIf you did not request this, ignore this email.`,
    });
  } catch {
    await User.updateOne({ _id: user._id, resetTokenHash: hash }, { $unset: { resetTokenHash: 1, resetExpiresAt: 1 } });
    console.error('Admin password reset email delivery failed.');
  }
}

router.post('/forgot-password', limiter, (req, res) => {
  const email = typeof req.body.email === 'string' ? normalizeEmail(req.body.email) : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return res.status(400).json({ success: false, message: 'Enter a valid email address.' });
  }
  if (!smtpUser || !smtpPass) {
    return res.status(503).json({ success: false, message: 'Password reset email is not configured.' });
  }
  res.json({ success: true, message: 'If this email belongs to a local admin account, a reset link will be sent.' });
  void sendReset(email).catch(() => console.error('Admin password reset request failed.'));
});

router.post('/reset-password', limiter, async (req, res) => {
  const { token, password } = req.body;
  if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token) ||
      typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
    return res.status(400).json({ success: false, message: 'Invalid reset link or password. Use at least 8 characters, up to 72 bytes.' });
  }
  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const result = await User.updateOne({
      resetTokenHash: digest(token), resetExpiresAt: { $gt: new Date() }, authProvider: 'local',
    }, {
      $set: { password: passwordHash },
      $unset: { resetTokenHash: 1, resetExpiresAt: 1 },
      $inc: { tokenVersion: 1 },
    });
    if (!result.modifiedCount) return res.status(400).json({ success: false, message: 'This reset link is invalid or expired.' });
    return res.json({ success: true, message: 'Password updated. Please sign in.' });
  } catch {
    return res.status(500).json({ success: false, message: 'Unable to reset password.' });
  }
});

module.exports = router;
