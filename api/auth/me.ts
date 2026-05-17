import { requireAuth } from '../_lib/auth';
import { json, methodNotAllowed } from '../_lib/response';

export default function handler(req: any, res: any) {
  if (req.method !== 'GET') return methodNotAllowed(res, ['GET']);
  const auth = requireAuth(req, res);
  if (!auth) return;
  return json(res, 200, { ok: true, user: auth.publicUser, claims: auth.claims });
}
