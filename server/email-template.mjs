function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeader(value) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function formatIstTimestamp(date = new Date()) {
  try {
    return `${new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date)} IST`;
  } catch {
    return date.toISOString();
  }
}

/**
 * Shared responsive cross-client email document shell (desktop, Outlook MSO, iOS/Android mail).
 */
function renderEmailShell({ title, preheaderText, eyebrow, heading, subtitleHtml, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="color-scheme" content="light" />
  <meta name="supported-color-schemes" content="light" />
  <title>${escapeHtml(title)}</title>
  <style type="text/css">
    body, table, td, p, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; border-collapse: collapse; }
    img { border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    @media only screen and (max-width: 580px) {
      .outer-pad { padding: 14px 10px !important; }
      .card-pad { padding-left: 18px !important; padding-right: 18px !important; }
      .stack-cell { display: block !important; width: 100% !important; box-sizing: border-box !important; }
      .stack-label { padding: 11px 0 2px 0 !important; }
      .stack-value { padding: 0 0 11px 0 !important; border-top: 0 !important; }
      .action-cell { display: block !important; width: 100% !important; padding: 0 0 10px 0 !important; }
      .action-btn { display: block !important; text-align: center !important; }
      .otp-digits { font-size: 26px !important; letter-spacing: 5px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f4f5f6;color:#0d141a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="display:none;font-size:1px;color:#f4f5f6;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
    ${escapeHtml(preheaderText)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" bgcolor="#f4f5f6" style="background-color:#f4f5f6;">
    <tr>
      <td align="center" class="outer-pad" style="padding:28px 16px;">
        <!--[if mso]>
        <table role="presentation" cellpadding="0" cellspacing="0" width="600" align="center"><tr><td>
        <![endif]-->
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" bgcolor="#ffffff" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #d9dee2;border-radius:8px;overflow:hidden;">
          <!-- Two-tone Brand Rule -->
          <tr>
            <td style="padding:0;line-height:4px;font-size:4px;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td width="82%" height="4" bgcolor="#084c61" style="background-color:#084c61;height:4px;line-height:4px;font-size:4px;">&nbsp;</td>
                  <td width="18%" height="4" bgcolor="#c81e3a" style="background-color:#c81e3a;height:4px;line-height:4px;font-size:4px;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Header -->
          <tr>
            <td class="card-pad" style="padding:26px 28px 18px 28px;border-bottom:1px solid #e2e6ea;">
              <p style="margin:0;font-size:11px;line-height:1.4;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#084c61;">
                ${escapeHtml(eyebrow)}
              </p>
              <h1 style="margin:8px 0 6px 0;font-size:22px;line-height:1.25;font-weight:700;color:#0d141a;letter-spacing:-0.01em;">
                ${escapeHtml(heading)}
              </h1>
              <p style="margin:0;font-size:13px;line-height:1.5;color:#556270;">
                ${subtitleHtml}
              </p>
            </td>
          </tr>

          ${bodyHtml}

          <!-- Corporate Footer -->
          <tr>
            <td class="card-pad" bgcolor="#f8f8f6" style="background-color:#f8f8f6;border-top:1px solid #e2e6ea;padding:16px 28px 20px 28px;">
              <p style="margin:0 0 4px 0;font-size:12px;line-height:1.5;font-weight:600;color:#334155;">
                Gemtrack Inquiry Desk &middot; gemtrack.co.in
              </p>
              <p style="margin:0;font-size:11px;line-height:1.55;color:#64748b;">
                Head &amp; Corporate Office: Office No. 315-B, 3rd Floor, Indralok Arcade, Near Talav Gate Fatak, Jayshree Road, Junagadh 362001 (Gujarat), India.
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td></tr></table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildInquiryEmail({ name, organization, email, phone, division, message }) {
  const safeName = sanitizeHeader(name);
  const safeOrg = sanitizeHeader(organization);
  const safeEmail = sanitizeHeader(email);
  const safePhone = sanitizeHeader(phone);
  const safeDivision = sanitizeHeader(division || 'General Inquiry');
  const cleanMessage = String(message || '').trim();
  const timestamp = formatIstTimestamp();

  const subject = `[Gemtrack Inquiry] ${safeDivision} - ${safeOrg}`;
  const replySubject = encodeURIComponent(`Re: ${safeDivision} Inquiry (${safeOrg})`);
  const dialHref = `tel:${safePhone.replace(/[^\d+]/g, '') || safePhone}`;

  const preheaderText = `${safeName} (${safeOrg}) — ${safeDivision}: ${cleanMessage
    .replace(/\s+/g, ' ')
    .slice(0, 110)}`;

  const text = [
    'GEMTRACK E-PROCUREMENT PRIVATE LIMITED',
    `New Website Inquiry (${timestamp})`,
    '==================================================',
    '',
    `Division     : ${safeDivision}`,
    `Name         : ${safeName}`,
    `Organization : ${safeOrg}`,
    `Email        : ${safeEmail} (OTP Verified)`,
    `Phone        : ${safePhone}`,
    '',
    'Requirement / Message:',
    '--------------------------------------------------',
    cleanMessage,
    '--------------------------------------------------',
    '',
    'Submitted via gemtrack.co.in contact form.',
    'Office No. 315-B, 3rd Floor, Indralok Arcade, Near Talav Gate Fatak,',
    'Jayshree Road, Junagadh 362001 (Gujarat), India.',
  ].join('\n');

  const rows = [
    { label: 'Name', valueHtml: escapeHtml(safeName) },
    { label: 'Hospital / Org', valueHtml: escapeHtml(safeOrg) },
    {
      label: 'Division',
      valueHtml: `<strong style="color:#084c61;">${escapeHtml(safeDivision)}</strong>`,
    },
    {
      label: 'Email',
      valueHtml: `<a href="mailto:${escapeHtml(safeEmail)}?subject=${replySubject}" style="color:#084c61;text-decoration:underline;word-break:break-all;">${escapeHtml(safeEmail)}</a> <span style="font-size:11px;color:#047857;font-weight:600;">(Verified)</span>`,
    },
    {
      label: 'Contact',
      valueHtml: `<a href="${escapeHtml(dialHref)}" style="color:#0d141a;text-decoration:none;font-weight:600;">${escapeHtml(safePhone)}</a>`,
    },
  ];

  const rowsHtml = rows
    .map(
      (row, idx) => `
        <tr>
          <td class="stack-cell stack-label" valign="top" style="width:148px;padding:11px 12px 11px 0;${
            idx === 0 ? '' : 'border-top:1px solid #edf0f3;'
          }font-size:12px;line-height:1.4;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#556270;">
            ${row.label}
          </td>
          <td class="stack-cell stack-value" valign="top" style="padding:11px 0;${
            idx === 0 ? '' : 'border-top:1px solid #edf0f3;'
          }font-size:15px;line-height:1.45;color:#0d141a;word-break:break-word;overflow-wrap:anywhere;">
            ${row.valueHtml}
          </td>
        </tr>`
    )
    .join('');

  const messageHtml = escapeHtml(cleanMessage).replace(/\r?\n/g, '<br />');

  const bodyHtml = `
          <!-- Contact Details Table -->
          <tr>
            <td class="card-pad" style="padding:12px 28px 14px 28px;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                ${rowsHtml}
              </table>
            </td>
          </tr>

          <!-- Message Body -->
          <tr>
            <td class="card-pad" style="padding:6px 28px 24px 28px;">
              <p style="margin:0 0 10px 0;font-size:11px;line-height:1.4;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#556270;">
                Requirement / Message
              </p>
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td bgcolor="#f8f8f6" style="background-color:#f8f8f6;border-left:3px solid #084c61;padding:15px 18px;border-radius:0 6px 6px 0;font-size:15px;line-height:1.65;color:#1e293b;word-break:break-word;">
                    ${messageHtml}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Action Buttons (Bulletproof Table Cells for Outlook + Mobile Touch) -->
          <tr>
            <td class="card-pad" style="padding:0 28px 26px 28px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="action-cell" valign="top" style="padding-right:10px;padding-bottom:8px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                      <tr>
                        <td align="center" bgcolor="#084c61" style="background-color:#084c61;border-radius:6px;">
                          <a class="action-btn" href="mailto:${escapeHtml(safeEmail)}?subject=${replySubject}" style="display:inline-block;padding:12px 20px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;font-weight:700;line-height:1.2;color:#ffffff;text-decoration:none;border-radius:6px;">
                            Reply to ${escapeHtml(safeName)}
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td class="action-cell" valign="top" style="padding-bottom:8px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                      <tr>
                        <td align="center" bgcolor="#ffffff" style="background-color:#ffffff;border:1px solid #cbd5e1;border-radius:6px;">
                          <a class="action-btn" href="${escapeHtml(dialHref)}" style="display:inline-block;padding:11px 18px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;font-weight:600;line-height:1.2;color:#0d141a;text-decoration:none;border-radius:6px;">
                            Call ${escapeHtml(safePhone)}
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>`;

  const html = renderEmailShell({
    title: subject,
    preheaderText,
    eyebrow: 'Gemtrack E-Procurement Private Limited',
    heading: 'New Website Inquiry',
    subtitleHtml: `Received ${escapeHtml(timestamp)} &middot; <strong style="color:#0d141a;">${escapeHtml(safeDivision)}</strong>`,
    bodyHtml,
  });

  return { subject, text, html, safeName, safeEmail };
}

export function buildOtpEmail({ otp, email, name, expiresMinutes = 10 }) {
  const safeOtp = sanitizeHeader(otp).replace(/\D/g, '').slice(0, 6);
  const safeEmail = sanitizeHeader(email);
  const safeName = sanitizeHeader(name);
  const timestamp = formatIstTimestamp();

  const subject = `${safeOtp} is your Gemtrack verification code`;
  const preheaderText = `Enter code ${safeOtp} on gemtrack.co.in to verify your email address. Valid for ${expiresMinutes} minutes.`;
  const greeting = safeName ? `Hello ${safeName},` : 'Hello,';

  const text = [
    'GEMTRACK E-PROCUREMENT PRIVATE LIMITED',
    `Email Verification Code (${timestamp})`,
    '==================================================',
    '',
    greeting,
    '',
    `Your verification code is: ${safeOtp}`,
    '',
    `Enter this 6-digit code on the gemtrack.co.in contact form to confirm ${safeEmail} and enable inquiry submission.`,
    `This code expires in ${expiresMinutes} minutes and works for a single submission.`,
    '',
    'If you did not request this code, you can safely ignore this message.',
    '',
    'Office No. 315-B, 3rd Floor, Indralok Arcade, Near Talav Gate Fatak,',
    'Jayshree Road, Junagadh 362001 (Gujarat), India.',
  ].join('\n');

  const bodyHtml = `
          <tr>
            <td class="card-pad" style="padding:20px 28px 16px 28px;font-size:15px;line-height:1.6;color:#1e293b;">
              <p style="margin:0 0 12px 0;">${escapeHtml(greeting)}</p>
              <p style="margin:0;">
                Use the verification code below on <strong>gemtrack.co.in</strong> to confirm
                <span style="color:#084c61;font-weight:600;word-break:break-all;">${escapeHtml(safeEmail)}</span>
                and enable your inquiry submission.
              </p>
            </td>
          </tr>

          <!-- Single-Column Centered OTP Card -->
          <tr>
            <td class="card-pad" style="padding:4px 28px 20px 28px;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td bgcolor="#f8f8f6" style="background-color:#f8f8f6;border:1px solid #cbd5e1;border-left:4px solid #084c61;border-radius:6px;padding:20px 20px;text-align:center;">
                    <p style="margin:0 0 8px 0;font-size:11px;line-height:1.4;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#556270;">
                      One-Time Verification Code
                    </p>
                    <p class="otp-digits" style="margin:0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:32px;line-height:1.2;font-weight:700;letter-spacing:8px;color:#0d141a;">
                      ${escapeHtml(safeOtp)}
                    </p>
                    <p style="margin:10px 0 0 0;font-size:12px;line-height:1.4;color:#556270;">
                      Valid for ${expiresMinutes} minutes &middot; Single use only
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Security Guidance -->
          <tr>
            <td class="card-pad" style="padding:0 28px 24px 28px;font-size:13px;line-height:1.55;color:#64748b;">
              <p style="margin:0;">
                If you did not request this verification code on gemtrack.co.in, no further action is required and you can ignore this email.
              </p>
            </td>
          </tr>`;

  const html = renderEmailShell({
    title: subject,
    preheaderText,
    eyebrow: 'Gemtrack E-Procurement Private Limited',
    heading: 'Confirm your email address',
    subtitleHtml: `Requested ${escapeHtml(timestamp)} &middot; Contact form verification`,
    bodyHtml,
  });

  return { subject, text, html };
}
