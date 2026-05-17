import { findUserByEmail, publicUser, storageMode, touchLastLogin } from '../_lib/database';
import { issueTokens, verifyPassword } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const body = await getBody<{ email: string; password: string }>(req);
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  if (!email || !password) return json(res, 400, { ok: false, message: 'Email and password required' });
  const user = await findUserByEmail(email);
  if (!user) return json(res, 401, { ok: false, message: 'Invalid credentials' });
  if (user.isSuspended) return json(res, 403, { ok: false, message: 'This account is suspended' });
  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) return json(res, 401, { ok: false, message: 'Invalid credentials' });
  await touchLastLogin(user.id);
  const tokens = issueTokens(user);
  return json(res, 200, { ok: true, user: publicUser({ ...user, lastLoginAt: new Date().toISOString() }), storageMode: storageMode(), ...tokens });
}
