export interface InquiryPayload {
  name: string;
  organization: string;
  email: string;
  phone: string;
  division: string;
  message: string;
  otpChallengeId?: string;
  otpToken?: string;
}

export type MailDeliveryStatus =
  | { mode: 'sent'; detail: string }
  | { mode: 'error'; detail: string };

export interface SendOtpResult {
  ok: boolean;
  challengeId?: string;
  cooldownSeconds?: number;
  retryAfterSeconds?: number;
  message: string;
}

export interface VerifyOtpResult {
  ok: boolean;
  verificationToken?: string;
  verifiedEmail?: string;
  message: string;
}

function isConfiguredKey(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  return (
    trimmed.length > 0 &&
    !trimmed.startsWith('YOUR_') &&
    trimmed !== '11111' &&
    trimmed !== 'placeholder'
  );
}

function buildContactEndpoint(subpath = ''): { url: string; headers: Record<string, string> } {
  const baseUrl = (import.meta.env.VITE_SMTP_API_URL?.trim() || '/api/contact').replace(/\/+$/, '');
  const customKey = import.meta.env.VITE_SMTP_API_KEY?.trim();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  if (isConfiguredKey(customKey)) {
    headers.Authorization = `Bearer ${customKey}`;
  }
  return { url: `${baseUrl}${subpath}`, headers };
}

export async function sendEmailOtp(email: string, name?: string): Promise<SendOtpResult> {
  const { url, headers } = buildContactEndpoint('/send-otp');
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({ email: email.trim(), name: name?.trim() || '' }),
      signal: AbortSignal.timeout(12000),
    });

    const data = (await res.json().catch(() => null)) as {
      ok?: boolean;
      challengeId?: string;
      cooldownSeconds?: number;
      retryAfterSeconds?: number;
      message?: string;
    } | null;

    if (res.ok && data?.ok && data.challengeId) {
      return {
        ok: true,
        challengeId: data.challengeId,
        cooldownSeconds: data.cooldownSeconds ?? 45,
        message: 'Verification OTP sent to your email.',
      };
    }

    return {
      ok: false,
      retryAfterSeconds: data?.retryAfterSeconds,
      message: data?.message || 'Unable to send OTP right now. Please check your email and retry.',
    };
  } catch {
    return {
      ok: false,
      message: 'Unable to reach verification service right now. Please try again shortly.',
    };
  }
}

export async function verifyEmailOtp(
  email: string,
  challengeId: string,
  otp: string
): Promise<VerifyOtpResult> {
  const { url, headers } = buildContactEndpoint('/verify-otp');
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        email: email.trim(),
        challengeId: challengeId.trim(),
        otp: otp.trim(),
      }),
      signal: AbortSignal.timeout(10000),
    });

    const data = (await res.json().catch(() => null)) as {
      ok?: boolean;
      verificationToken?: string;
      verifiedEmail?: string;
      message?: string;
    } | null;

    if (res.ok && data?.ok && data.verificationToken) {
      return {
        ok: true,
        verificationToken: data.verificationToken,
        verifiedEmail: data.verifiedEmail,
        message: 'Email verified successfully.',
      };
    }

    return {
      ok: false,
      message: data?.message || 'Invalid or expired OTP code. Please try again.',
    };
  } catch {
    return {
      ok: false,
      message: 'Unable to verify OTP right now. Please try again shortly.',
    };
  }
}

/**
 * Dispatches verified contact form submissions through the SMTP endpoint (/api/contact).
 */
export async function sendInquiryEmail(
  payload: InquiryPayload,
  targetEmail: string
): Promise<MailDeliveryStatus> {
  const { url, headers } = buildContactEndpoint();

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        ...payload,
        toEmail: targetEmail,
        subject: `[Inquiry] ${payload.division} — ${payload.organization}`,
      }),
      signal: AbortSignal.timeout(12000),
    });

    const data = (await res.json().catch(() => null)) as {
      ok?: boolean;
      message?: string;
    } | null;

    if (res.ok && data?.ok) {
      return {
        mode: 'sent',
        detail:
          'Thank you! Your verified inquiry has been sent successfully. Our team will get back to you shortly.',
      };
    }

    return {
      mode: 'error',
      detail:
        data?.message ||
        'We could not send your inquiry right now. Please try again shortly or reach us at info@gemtrack.co.in.',
    };
  } catch {
    return {
      mode: 'error',
      detail:
        'We could not reach the mail service right now. Please try again shortly or reach us at info@gemtrack.co.in.',
    };
  }
}
