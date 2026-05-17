import { createUser, findUserByEmail, publicUser, storageMode } from '../_lib/database';
import { hashPassword, issueTokens } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const body = await getBody<{ name: string; email: string; phone: string; password: string }>(req);
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const phone = String(body.phone || '').trim();
  const password = String(body.password || '');
  if (!name || !email || !phone || password.length < 6) return json(res, 400, { ok: false, message: 'Name, email, phone and 6+ char password required' });
  if (await findUserByEmail(email)) return json(res, 409, { ok: false, message: 'Email already registered' });
  const passwordHash = await hashPassword(password);
  const user = await createUser({ name, email, phone, passwordHash });
  const tokens = issueTokens(user);
  return json(res, 201, { ok: true, user: publicUser(user), storageMode: storageMode(), ...tokens });
}
