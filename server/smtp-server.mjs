import http from 'node:http';
import { handleContactRequest, sendJson } from './smtp-handler.mjs';

const SERVER_PORT = Number(process.env.MAIL_SERVER_PORT || 3001);

const server = http.createServer(async (req, res) => {
  const pathname = String(req.url || '').split('?')[0];

  if (pathname === '/api/health' && req.method === 'GET') {
    const configured = Boolean(
      process.env.MAIL_USERNAME?.trim() && process.env.MAIL_PASSWORD?.trim()
    );
    sendJson(res, 200, { ok: true, smtpConfigured: configured });
    return;
  }

  if (
    pathname === '/api/contact' ||
    pathname === '/api/contact/send-otp' ||
    pathname === '/api/contact/verify-otp'
  ) {
    await handleContactRequest(req, res, process.env);
    return;
  }

  sendJson(res, 404, { ok: false, message: 'Not found' });
});

server.listen(SERVER_PORT, '127.0.0.1', () => {
  const host = process.env.MAIL_HOST || 'smtp.gmail.com';
  const port = Number(process.env.MAIL_PORT || 587);
  const configured = Boolean(
    process.env.MAIL_USERNAME?.trim() && process.env.MAIL_PASSWORD?.trim()
  );
  console.log(
    `SMTP Mailer listening on http://127.0.0.1:${SERVER_PORT} (host=${host}:${port}, configured=${configured})`
  );
});
