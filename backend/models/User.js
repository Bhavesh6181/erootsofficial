const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    minlength: 6,
  },
  name: {
    type: String,
    trim: true,
  },
  profilePicture: {
    type: String,
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true, // Allows multiple null values
  },
  authProvider: {
    type: String,
    enum: ['local', 'google'],
    default: 'local',
  },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user',
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  resetTokenHash: { type: String, select: false },
  resetExpiresAt: { type: Date, select: false },
  tokenVersion: { type: Number, default: 0 },
}, {
  timestamps: true,
});

// Hash password before saving (only for local auth)
userSchema.pre('save', async function() {
  if (!this.isModified('password') || this.authProvider !== 'local') return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  if (!this.password || typeof candidatePassword !== 'string') return false;
  return bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  delete user.resetTokenHash;
  delete user.resetExpiresAt;
  delete user.tokenVersion;
  return user;
};

module.exports = mongoose.model('User', userSchema);
