import type { IncomingMessage, ServerResponse } from 'node:http';

export default function contact(
  req: IncomingMessage,
  res: ServerResponse,
  settings?: { RESEND_API_KEY?: string; CONTACT_FROM_EMAIL?: string },
): Promise<void>;
