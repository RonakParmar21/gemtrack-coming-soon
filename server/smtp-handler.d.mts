import type { IncomingMessage, ServerResponse } from 'node:http';

export function sendJson(res: ServerResponse, status: number, data: unknown): void;

export function handleContactRequest(
  req: IncomingMessage,
  res: ServerResponse,
  envSource?: Record<string, string | undefined>
): Promise<void>;
