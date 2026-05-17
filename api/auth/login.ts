import { findUserByEmail, publicUser } from '../_lib/database';
import { issueTokens, verifyPassword } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const body = await getBody<{ email: string; password: string }>(req);
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  if (!email || !password) return json(res, 400, { ok: false, message: 'Email and password are required' });

  const user = findUserByEmail(email);
  if (!user) return json(res, 401, { ok: false, message: 'Invalid email or password' });
  if (user.isSuspended) return json(res, 403, { ok: false, message: 'This account is suspended' });

  const matched = await verifyPassword(password, user.passwordHash);
  if (!matched) return json(res, 401, { ok: false, message: 'Invalid email or password' });

  user.lastLoginAt = new Date().toISOString();
  const tokens = issueTokens(user);
  return json(res, 200, { ok: true, user: publicUser(user), ...tokens });
}
