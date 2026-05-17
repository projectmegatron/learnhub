import { findUserById, publicUser } from '../_lib/database';
import { issueTokens, verifyToken } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const body = await getBody<{ refreshToken: string }>(req);
  try {
    const claims = verifyToken(String(body.refreshToken || ''), 'refresh');
    const user = findUserById(claims.sub);
    if (!user || user.isSuspended) return json(res, 401, { ok: false, message: 'User not found or suspended' });
    const tokens = issueTokens(user);
    return json(res, 200, { ok: true, user: publicUser(user), ...tokens });
  } catch {
    return json(res, 401, { ok: false, message: 'Invalid refresh token' });
  }
}
