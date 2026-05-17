import { AuthSession, User } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

interface LoginResponse {
  ok: boolean;
  message?: string;
  user?: Partial<User> & { id: string; role: User['role']; permissions?: string[] };
  accessToken?: string;
  refreshToken?: string;
  sessionId?: string;
  expiresIn?: string;
}

const readToken = () => {
  try {
    const saved = window.localStorage.getItem('learnhub_auth_session');
    if (!saved) return null;
    const parsed = JSON.parse(saved) as AuthSession;
    return parsed.accessToken || null;
  } catch {
    return null;
  }
};

export const apiRequest = async <T>(path: string, init: RequestInit = {}): Promise<T> => {
  const token = readToken();
  const headers = new Headers(init.headers || {});
  headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `API failed with ${response.status}`);
  return data as T;
};

export const authApi = {
  login: (email: string, password: string) =>
    apiRequest<LoginResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => apiRequest<LoginResponse>('/api/auth/me'),
  register: (input: { name: string; email: string; phone: string; password: string }) =>
    apiRequest<LoginResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(input),
    }),
};

export const lmsApi = {
  listCourses: () => apiRequest('/api/courses'),
  createCourse: (input: unknown) => apiRequest('/api/courses', { method: 'POST', body: JSON.stringify(input) }),
  submitAssignment: (input: unknown) => apiRequest('/api/submissions', { method: 'POST', body: JSON.stringify(input) }),
  gradeSubmission: (input: unknown) => apiRequest('/api/submissions/grade', { method: 'POST', body: JSON.stringify(input) }),
  adminDashboard: () => apiRequest('/api/admin/dashboard'),
  aiGenerate: (input: unknown) => apiRequest('/api/ai/generate', { method: 'POST', body: JSON.stringify(input) }),
};
