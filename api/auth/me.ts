import { requireAuth } from '../_lib/auth';
import { json, methodNotAllowed } from '../_lib/response';
import { storageMode } from '../_lib/database';

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') return methodNotAllowed(res, ['GET']);
  const auth = await requireAuth(req, res);
  if (!auth) return;
  return json(res, 200, { ok: true, user: auth.publicUser, storageMode: storageMode() });
}
