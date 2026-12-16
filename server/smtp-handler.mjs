import nodemailer from 'nodemailer';
import { buildInquiryEmail, buildOtpEmail, sanitizeHeader } from './email-template.mjs';
import {
  consumeVerifiedSubmissionToken,
  createOtpChallenge,
  isVerifiedSubmissionToken,
  rollbackOtpChallenge,
  verifyOtpChallenge,
} from './otp-store.mjs';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 64 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function getSmtpConfig(envSource, mode = 'default') {
  const prefix = mode === 'otp' ? 'OTP_MAIL_' : 'MAIL_';
  const host =
    (mode === 'otp' && envSource.OTP_MAIL_HOST?.trim()) || envSource.MAIL_HOST?.trim() || 'smtp.gmail.com';
  const port = Number(
    (mode === 'otp' && envSource.OTP_MAIL_PORT?.trim()) || envSource.MAIL_PORT?.trim() || 587
  );
  const username =
    (mode === 'otp' && envSource.OTP_MAIL_USERNAME?.trim()) || envSource.MAIL_USERNAME?.trim() || '';
  const password =
    (mode === 'otp' && envSource.OTP_MAIL_PASSWORD?.trim()) || envSource.MAIL_PASSWORD?.trim() || '';
  const fromAddress =
    envSource[`${prefix}FROM`]?.trim() ||
    envSource.MAIL_FROM?.trim() ||
    username;
  const receiver = envSource.MAIL_TO?.trim() || envSource.MAIL_USERNAME?.trim() || 'info@gemtrack.co.in';

  return { host, port, username, password, fromAddress, receiver };
}

function createTransporter({ host, port, username, password }) {
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user: username,
      pass: password.replace(/\s+/g, ''),
    },
  });
}

async function handleSendOtp(body, res, smtpConfig) {
  const email = String(body.email || '').trim();
  const name = String(body.name || '').trim();

  if (!EMAIL_PATTERN.test(email)) {
    sendJson(res, 400, { ok: false, message: 'Please enter a valid email address.' });
    return;
  }

  const challenge = createOtpChallenge(email);
  if (!challenge.ok) {
    sendJson(res, 429, {
      ok: false,
      retryAfterSeconds: challenge.retryAfterSeconds,
      message: `Please wait ${challenge.retryAfterSeconds}s before requesting another OTP.`,
    });
    return;
  }

  const formatted = buildOtpEmail({
    otp: challenge.otp,
    email,
    name,
    expiresMinutes: Math.round(challenge.expiresInSeconds / 60),
  });

  try {
    const transporter = createTransporter(smtpConfig);
    await transporter.sendMail({
      from: `"Gemtrack Verification" <${sanitizeHeader(smtpConfig.fromAddress)}>`,
      to: sanitizeHeader(email),
      subject: formatted.subject,
      text: formatted.text,
      html: formatted.html,
    });

    sendJson(res, 200, {
      ok: true,
      challengeId: challenge.challengeId,
      expiresInSeconds: challenge.expiresInSeconds,
      cooldownSeconds: challenge.cooldownSeconds,
    });
  } catch (err) {
    rollbackOtpChallenge(email, challenge.challengeId);
    console.error('[SMTP] OTP email delivery failed:', err instanceof Error ? err.message : String(err));
    sendJson(res, 500, {
      ok: false,
      message: 'Unable to send verification OTP right now. Please try again shortly.',
    });
  }
}

function handleVerifyOtp(body, res) {
  const email = String(body.email || '').trim();
  const challengeId = String(body.challengeId || '').trim();
  const otp = String(body.otp || '').trim();

  if (!EMAIL_PATTERN.test(email) || !challengeId || !/^\d{6}$/.test(otp)) {
    sendJson(res, 400, {
      ok: false,
      message: 'Please enter the 6-digit verification code sent to your email.',
    });
    return;
  }

  const result = verifyOtpChallenge(email, challengeId, otp);
  if (!result.ok) {
    sendJson(res, result.status || 400, { ok: false, message: result.message });
    return;
  }

  sendJson(res, 200, {
    ok: true,
    verificationToken: result.verificationToken,
    verifiedEmail: result.verifiedEmail,
  });
}

function ensureSmtpCredentials(config, label, res) {
  if (config.username && config.password) return true;
  console.error(`[SMTP] Missing ${label} credentials or password in .env`);
  sendJson(res, 503, {
    ok: false,
    needsConfig: true,
    message: 'SMTP credentials not configured.',
  });
  return false;
}

export async function handleContactRequest(req, res, envSource = process.env) {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, message: 'Method not allowed' });
    return;
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    sendJson(res, 400, { ok: false, message: String(err) });
    return;
  }

  const reqPath = String(req.originalUrl || req.url || '')
    .split('?')[0]
    .replace(/\/+$/, '');

  if (reqPath.endsWith('/send-otp')) {
    const otpConfig = getSmtpConfig(envSource, 'otp');
    if (!ensureSmtpCredentials(otpConfig, 'OTP_MAIL_USERNAME / MAIL_USERNAME', res)) return;
    await handleSendOtp(body, res, otpConfig);
    return;
  }

  if (reqPath.endsWith('/verify-otp')) {
    handleVerifyOtp(body, res);
    return;
  }

  const smtpConfig = getSmtpConfig(envSource, 'default');
  if (!ensureSmtpCredentials(smtpConfig, 'MAIL_USERNAME', res)) return;

  const name = String(body.name || '').trim();
  const organization = String(body.organization || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const division = String(body.division || 'General Inquiry').trim();
  const message = String(body.message || '').trim();
  const otpChallengeId = String(body.otpChallengeId || '').trim();
  const otpToken = String(body.otpToken || '').trim();

  if (!name || !organization || !EMAIL_PATTERN.test(email) || !phone || message.length < 15) {
    sendJson(res, 400, { ok: false, message: 'Please fill out all required fields.' });
    return;
  }

  if (!isVerifiedSubmissionToken(email, otpChallengeId, otpToken)) {
    sendJson(res, 403, {
      ok: false,
      needsOtp: true,
      message: 'Please verify your email address with the 6-digit OTP before submitting.',
    });
    return;
  }

  const receiver =
    smtpConfig.receiver ||
    (body.toEmail && String(body.toEmail).includes('@')
      ? String(body.toEmail).trim()
      : 'info@gemtrack.co.in');

  try {
    const formatted = buildInquiryEmail({
      name,
      organization,
      email,
      phone,
      division,
      message,
    });

    const transporter = createTransporter(smtpConfig);
    await transporter.sendMail({
      from: `"Gemtrack Website" <${sanitizeHeader(smtpConfig.fromAddress)}>`,
      to: sanitizeHeader(receiver),
      replyTo: `"${formatted.safeName.replace(/"/g, '')}" <${formatted.safeEmail}>`,
      subject: formatted.subject,
      text: formatted.text,
      html: formatted.html,
    });

    consumeVerifiedSubmissionToken(email, otpChallengeId);
    sendJson(res, 200, { ok: true, provider: `SMTP (${smtpConfig.host})` });
  } catch (err) {
    console.error('[SMTP] Mail delivery failed:', err instanceof Error ? err.message : String(err));
    sendJson(res, 500, {
      ok: false,
      message: 'Unable to complete mail delivery right now.',
    });
  }
}
