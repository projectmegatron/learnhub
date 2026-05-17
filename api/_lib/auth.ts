import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { AuthClaims, UserRole } from './types';
import { findUserById, publicUser } from './database';
import { json } from './response';

const ACCESS_EXPIRES_IN = process.env.JWT_ACCESS_EXPIRES_IN || '8h';
const REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '30d';

const getSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    return 'learnhub-local-development-secret-change-before-production-32chars';
  }
  return secret;
};

export const hashPassword = (password: string) => bcrypt.hash(password, 10);
export const verifyPassword = (password: string, hash: string) => bcrypt.compare(password, hash);

export const issueTokens = (user: { id: string; role: UserRole; permissions: any[] }) => {
  const sessionId = `sess_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  const base = { sub: user.id, role: user.role, permissions: user.permissions, sessionId };
  const accessOptions: SignOptions = { expiresIn: ACCESS_EXPIRES_IN as SignOptions['expiresIn'] };
  const refreshOptions: SignOptions = { expiresIn: REFRESH_EXPIRES_IN as SignOptions['expiresIn'] };
  const accessToken = jwt.sign({ ...base, tokenType: 'access' }, getSecret(), accessOptions);
  const refreshToken = jwt.sign({ ...base, tokenType: 'refresh' }, getSecret(), refreshOptions);
  return { accessToken, refreshToken, sessionId, expiresIn: ACCESS_EXPIRES_IN };
};

export const verifyToken = (token: string, tokenType: 'access' | 'refresh' = 'access') => {
  const claims = jwt.verify(token, getSecret()) as AuthClaims;
  if (claims.tokenType !== tokenType) throw new Error('Invalid token type');
  return claims;
};

export const getBearerToken = (req: any) => {
  const header = req.headers.authorization || req.headers.Authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  return header.slice('Bearer '.length);
};

export const requireAuth = async (req: any, res: any, allowedRoles?: UserRole[]) => {
  const token = getBearerToken(req);
  if (!token) {
    json(res, 401, { ok: false, message: 'Missing Bearer token' });
    return null;
  }
  try {
    const claims = verifyToken(token, 'access');
    const user = await findUserById(claims.sub);
    if (!user || user.isSuspended) {
      json(res, 401, { ok: false, message: 'User not found or suspended' });
      return null;
    }
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      json(res, 403, { ok: false, message: 'Access denied by RBAC', requiredRoles: allowedRoles, yourRole: user.role });
      return null;
    }
    return { user, claims, publicUser: publicUser(user) };
  } catch (error) {
    json(res, 401, { ok: false, message: 'Invalid or expired token' });
    return null;
  }
};
