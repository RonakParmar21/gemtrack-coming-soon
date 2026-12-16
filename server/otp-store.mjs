import crypto from 'node:crypto';

const OTP_TTL_MS = 10 * 60 * 1000;
const VERIFIED_GRACE_MS = 20 * 60 * 1000;
const RESEND_COOLDOWN_MS = 45 * 1000;
const MAX_VERIFY_ATTEMPTS = 5;

const challengesByEmail = new Map();

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function hashOtp(challengeId, otp) {
  return crypto.createHash('sha256').update(`${challengeId}:${otp}`).digest('hex');
}

function timingSafeHexMatch(aHex, bHex) {
  if (typeof aHex !== 'string' || typeof bHex !== 'string' || aHex.length !== bHex.length) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(aHex, 'utf8'), Buffer.from(bHex, 'utf8'));
}

function purgeExpired() {
  const now = Date.now();
  for (const [key, entry] of challengesByEmail.entries()) {
    const expiryLimit = entry.verified ? entry.verifiedAt + VERIFIED_GRACE_MS : entry.expiresAt;
    if (now > expiryLimit || entry.used) {
      challengesByEmail.delete(key);
    }
  }
}

export function createOtpChallenge(email) {
  purgeExpired();
  const normalized = normalizeEmail(email);
  const existing = challengesByEmail.get(normalized);
  const now = Date.now();

  if (existing && now - existing.lastSentAt < RESEND_COOLDOWN_MS) {
    const waitSeconds = Math.ceil((RESEND_COOLDOWN_MS - (now - existing.lastSentAt)) / 1000);
    return { ok: false, retryAfterSeconds: waitSeconds };
  }

  const otp = String(crypto.randomInt(100000, 1000000));
  const challengeId = crypto.randomBytes(16).toString('hex');

  challengesByEmail.set(normalized, {
    challengeId,
    email: normalized,
    codeHash: hashOtp(challengeId, otp),
    expiresAt: now + OTP_TTL_MS,
    lastSentAt: now,
    attempts: 0,
    verified: false,
    verifiedAt: 0,
    verificationToken: null,
    used: false,
  });

  return {
    ok: true,
    challengeId,
    otp,
    expiresInSeconds: Math.floor(OTP_TTL_MS / 1000),
    cooldownSeconds: Math.floor(RESEND_COOLDOWN_MS / 1000),
  };
}

export function rollbackOtpChallenge(email, challengeId) {
  const normalized = normalizeEmail(email);
  const entry = challengesByEmail.get(normalized);
  if (entry && entry.challengeId === challengeId) {
    challengesByEmail.delete(normalized);
  }
}

export function verifyOtpChallenge(email, challengeId, otp) {
  purgeExpired();
  const normalized = normalizeEmail(email);
  const cleanCode = String(otp || '').replace(/\s+/g, '');
  const entry = challengesByEmail.get(normalized);

  if (!entry || !challengeId || entry.challengeId !== challengeId || entry.used) {
    return {
      ok: false,
      status: 400,
      message: 'Verification session not found or expired. Please request a new OTP.',
    };
  }

  if (Date.now() > entry.expiresAt) {
    challengesByEmail.delete(normalized);
    return {
      ok: false,
      status: 400,
      message: 'This verification code has expired. Please request a new OTP.',
    };
  }

  if (entry.attempts >= MAX_VERIFY_ATTEMPTS) {
    challengesByEmail.delete(normalized);
    return {
      ok: false,
      status: 429,
      message: 'Too many invalid OTP attempts. Please request a new verification code.',
    };
  }

  const candidateHash = hashOtp(entry.challengeId, cleanCode);
  if (!timingSafeHexMatch(candidateHash, entry.codeHash)) {
    entry.attempts += 1;
    const remaining = MAX_VERIFY_ATTEMPTS - entry.attempts;
    return {
      ok: false,
      status: 400,
      message:
        remaining > 0
          ? `Incorrect OTP. ${remaining} attempt${remaining === 1 ? '' : 's'} left.`
          : 'Too many invalid OTP attempts. Please request a new verification code.',
    };
  }

  const token = crypto.randomBytes(24).toString('hex');
  entry.verified = true;
  entry.verifiedAt = Date.now();
  entry.verificationToken = token;

  return {
    ok: true,
    verificationToken: token,
    verifiedEmail: normalized,
  };
}

export function isVerifiedSubmissionToken(email, challengeId, token) {
  purgeExpired();
  const normalized = normalizeEmail(email);
  const entry = challengesByEmail.get(normalized);
  if (!entry || !entry.verified || entry.used) return false;
  if (!challengeId || entry.challengeId !== challengeId) return false;
  if (Date.now() > entry.verifiedAt + VERIFIED_GRACE_MS) return false;
  return timingSafeHexMatch(String(token || ''), String(entry.verificationToken || ''));
}

export function consumeVerifiedSubmissionToken(email, challengeId) {
  const normalized = normalizeEmail(email);
  const entry = challengesByEmail.get(normalized);
  if (entry && entry.challengeId === challengeId) {
    entry.used = true;
    challengesByEmail.delete(normalized);
  }
}
