import { verifyToken, issueTokens } from '../_lib/auth';
import { findUserById, publicUser, storageMode } from '../_lib/database';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const body = await getBody<{ refreshToken: string }>(req);
  if (!body.refreshToken) return json(res, 400, { ok: false, message: 'refreshToken required' });
  try {
    const claims = verifyToken(body.refreshToken, 'refresh');
    const user = await findUserById(claims.sub);
    if (!user || user.isSuspended) return json(res, 401, { ok: false, message: 'User not found or suspended' });
    const tokens = issueTokens(user);
    return json(res, 200, { ok: true, user: publicUser(user), storageMode: storageMode(), ...tokens });
  } catch {
    return json(res, 401, { ok: false, message: 'Invalid refresh token' });
  }
}
