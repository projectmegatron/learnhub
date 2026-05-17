import { ApiCourse, ApiSubmission, ApiUser, PaymentRecord, UserRole } from './types';
import { rolePermissions } from './rbac';

const now = () => new Date().toISOString();

// bcrypt hash for password: demo123
export const DEMO_PASSWORD_HASH = '$2a$10$wt3o7vKNMn.1lp2Bq7/7M.519KzhoEH1Fz0BV8Epn.lcU/nE66VQy';

const hasSupabase = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

const sbHeaders = () => ({
  apikey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY || ''}`,
  'Content-Type': 'application/json',
  Prefer: 'return=representation',
});

const sbUrl = (path: string) => `${(process.env.SUPABASE_URL || '').replace(/\/$/, '')}/rest/v1/${path}`;

const sbFetch = async <T>(path: string, init: RequestInit = {}) => {
  const res = await fetch(sbUrl(path), { ...init, headers: { ...sbHeaders(), ...(init.headers || {}) } });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(data?.message || data?.hint || data?.details || `Supabase request failed: ${res.status}`);
  return data as T;
};

export const memoryUsers: ApiUser[] = [
  {
    id: 'student-101',
    name: 'Student Demo',
    email: 'student@learnhub.test',
    phone: '+880 1700-000001',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    passwordHash: DEMO_PASSWORD_HASH,
    permissions: rolePermissions.student,
    enrolledCourseIds: ['course-law-1'],
    completedLessonIds: ['law-lesson-1'],
    passedQuizIds: ['quiz-law-1'],
    passedModuleIds: [],
    isSuspended: false,
    createdAt: now(),
  },
  {
    id: 'teacher-101',
    name: 'Adv. Md. Rahman',
    email: 'teacher@learnhub.test',
    phone: '+880 1812-555777',
    role: 'teacher',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    passwordHash: DEMO_PASSWORD_HASH,
    permissions: rolePermissions.teacher,
    enrolledCourseIds: [],
    completedLessonIds: [],
    passedQuizIds: [],
    passedModuleIds: [],
    isSuspended: false,
    createdAt: now(),
  },
  {
    id: 'admin-101',
    name: 'LearnHub Admin',
    email: 'admin@learnhub.test',
    phone: '+880 1911-111222',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    passwordHash: DEMO_PASSWORD_HASH,
    permissions: rolePermissions.admin,
    enrolledCourseIds: [],
    completedLessonIds: [],
    passedQuizIds: [],
    passedModuleIds: [],
    isSuspended: false,
    createdAt: now(),
  },
];

export const memoryCourses: ApiCourse[] = [
  {
    id: 'course-law-1',
    title: 'Bangladesh Law Mastery: PRB, CrPC, Penal Code & Evidence Act',
    banglaTitle: 'বাংলাদেশ আইন শিক্ষা: পিআরবি, সিআরপিসি, দণ্ডবিধি ও সাক্ষ্য আইন',
    category: 'Law Education',
    price: 2500,
    status: 'approved',
    ownerTeacherId: 'teacher-101',
    freePreviewModuleCount: 1,
    freePreviewLessonCount: 3,
    isPublished: true,
    createdAt: now(),
  },
];

export const memorySubmissions: ApiSubmission[] = [];
export const memoryPayments: PaymentRecord[] = [];
export const memorySecurityLogs: any[] = [];

const mapProfile = async (row: any): Promise<ApiUser> => {
  const enrolledCourseIds = await getEnrollmentCourseIds(row.id);
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone || '',
    role: row.role as UserRole,
    avatar: row.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    passwordHash: row.password_hash,
    permissions: Array.isArray(row.permissions) ? row.permissions : rolePermissions[row.role as UserRole],
    enrolledCourseIds,
    completedLessonIds: [],
    passedQuizIds: [],
    passedModuleIds: [],
    isSuspended: Boolean(row.is_suspended),
    createdAt: row.created_at,
    lastLoginAt: row.last_login_at,
  };
};

const mapCourse = (row: any): ApiCourse => ({
  id: row.id,
  title: row.title,
  banglaTitle: row.bangla_title || row.title,
  category: row.category,
  price: Number(row.price || 0),
  status: row.status,
  ownerTeacherId: row.owner_teacher_id,
  freePreviewModuleCount: Number(row.free_preview_module_count || 1),
  freePreviewLessonCount: Number(row.free_preview_lesson_count || 3),
  isPublished: Boolean(row.is_published),
  createdAt: row.created_at,
});

const mapSubmission = (row: any): ApiSubmission => ({
  id: row.id,
  courseId: row.course_id,
  moduleId: row.module_id,
  studentId: row.student_id,
  answerText: row.answer_text,
  fileUrls: Array.isArray(row.file_urls) ? row.file_urls : [],
  status: row.status,
  score: row.score ?? undefined,
  teacherFeedback: row.teacher_feedback ?? undefined,
  createdAt: row.created_at,
});

const mapPayment = (row: any): PaymentRecord => ({
  id: row.id,
  userId: row.user_id,
  courseId: row.course_id,
  amount: Number(row.amount || 0),
  method: row.method,
  trxId: row.trx_id || undefined,
  status: row.status,
  createdAt: row.created_at,
});

export const publicUser = (user: ApiUser) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  avatar: user.avatar,
  permissions: user.permissions,
  enrolledCourseIds: user.enrolledCourseIds,
  completedLessonIds: user.completedLessonIds,
  passedQuizIds: user.passedQuizIds,
  passedModuleIds: user.passedModuleIds,
  isSuspended: user.isSuspended,
  lastLoginAt: user.lastLoginAt,
});

export const getEnrollmentCourseIds = async (userId: string) => {
  if (!hasSupabase()) return memoryUsers.find((u) => u.id === userId)?.enrolledCourseIds || [];
  const rows = await sbFetch<any[]>(`enrollments?user_id=eq.${encodeURIComponent(userId)}&select=course_id`);
  return rows.map((r) => r.course_id);
};

export const findUserByEmail = async (email: string) => {
  if (!hasSupabase()) return memoryUsers.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
  const rows = await sbFetch<any[]>(`profiles?email=eq.${encodeURIComponent(email.toLowerCase())}&select=*`);
  return rows[0] ? mapProfile(rows[0]) : null;
};

export const findUserById = async (id: string) => {
  if (!hasSupabase()) return memoryUsers.find((u) => u.id === id) || null;
  const rows = await sbFetch<any[]>(`profiles?id=eq.${encodeURIComponent(id)}&select=*`);
  return rows[0] ? mapProfile(rows[0]) : null;
};

export const touchLastLogin = async (id: string) => {
  if (!hasSupabase()) {
    const u = memoryUsers.find((item) => item.id === id);
    if (u) u.lastLoginAt = now();
    return;
  }
  await sbFetch(`profiles?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ last_login_at: now() }) });
};

export const createUser = async (input: { name: string; email: string; phone: string; role?: UserRole; passwordHash: string }) => {
  const role = input.role || 'student';
  if (!hasSupabase()) {
    const user: ApiUser = {
      id: `${role}-${Date.now()}`,
      name: input.name,
      email: input.email.toLowerCase(),
      phone: input.phone,
      role,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      passwordHash: input.passwordHash,
      permissions: rolePermissions[role],
      enrolledCourseIds: [],
      completedLessonIds: [],
      passedQuizIds: [],
      passedModuleIds: [],
      isSuspended: false,
      createdAt: now(),
    };
    memoryUsers.push(user);
    return user;
  }
  const rows = await sbFetch<any[]>('profiles', {
    method: 'POST',
    body: JSON.stringify({
      name: input.name,
      email: input.email.toLowerCase(),
      phone: input.phone,
      role,
      password_hash: input.passwordHash,
      permissions: rolePermissions[role],
      is_suspended: false,
    }),
  });
  return mapProfile(rows[0]);
};

export const listCourses = async (includeAll = false) => {
  if (!hasSupabase()) return includeAll ? memoryCourses : memoryCourses.filter((c) => c.isPublished || c.status === 'approved');
  const filter = includeAll ? '' : '&or=(is_published.eq.true,status.eq.approved)';
  const rows = await sbFetch<any[]>(`courses?select=*&order=created_at.desc${filter}`);
  return rows.map(mapCourse);
};

export const createCourseRecord = async (input: Omit<ApiCourse, 'id' | 'createdAt'>) => {
  if (!hasSupabase()) {
    const course: ApiCourse = { ...input, id: `course-${Date.now()}`, createdAt: now() };
    memoryCourses.unshift(course);
    return course;
  }
  const rows = await sbFetch<any[]>('courses', {
    method: 'POST',
    body: JSON.stringify({
      title: input.title,
      bangla_title: input.banglaTitle,
      category: input.category,
      price: input.price,
      status: input.status,
      owner_teacher_id: input.ownerTeacherId,
      free_preview_module_count: input.freePreviewModuleCount,
      free_preview_lesson_count: input.freePreviewLessonCount,
      is_published: input.isPublished,
    }),
  });
  return mapCourse(rows[0]);
};

export const updateCourseStatus = async (courseId: string, status: ApiCourse['status']) => {
  const isPublished = status === 'approved';
  if (!hasSupabase()) {
    const course = memoryCourses.find((c) => c.id === courseId);
    if (!course) return null;
    course.status = status;
    course.isPublished = isPublished;
    return course;
  }
  const rows = await sbFetch<any[]>(`courses?id=eq.${encodeURIComponent(courseId)}`, {
    method: 'PATCH',
    body: JSON.stringify({ status, is_published: isPublished }),
  });
  return rows[0] ? mapCourse(rows[0]) : null;
};

export const createEnrollment = async (userId: string, courseId: string) => {
  const existing = await getEnrollmentCourseIds(userId);
  if (existing.includes(courseId)) return { userId, courseId, status: 'active' };
  if (!hasSupabase()) {
    const user = memoryUsers.find((u) => u.id === userId);
    if (user && !user.enrolledCourseIds.includes(courseId)) user.enrolledCourseIds.push(courseId);
    return { userId, courseId, status: 'active' };
  }
  await sbFetch('enrollments', { method: 'POST', body: JSON.stringify({ user_id: userId, course_id: courseId, status: 'active' }) });
  return { userId, courseId, status: 'active' };
};

export const createPayment = async (input: { userId: string; courseId: string; amount: number; method: PaymentRecord['method']; trxId?: string }) => {
  if (!hasSupabase()) {
    const payment: PaymentRecord = { id: `pay-${Date.now()}`, userId: input.userId, courseId: input.courseId, amount: input.amount, method: input.method, trxId: input.trxId, status: 'pending', createdAt: now() };
    memoryPayments.unshift(payment);
    return payment;
  }
  const rows = await sbFetch<any[]>('payments', {
    method: 'POST',
    body: JSON.stringify({ user_id: input.userId, course_id: input.courseId, amount: input.amount, method: input.method, trx_id: input.trxId, status: 'pending' }),
  });
  return mapPayment(rows[0]);
};

export const listPayments = async () => {
  if (!hasSupabase()) return memoryPayments;
  const rows = await sbFetch<any[]>('payments?select=*&order=created_at.desc');
  return rows.map(mapPayment);
};

export const updatePaymentStatus = async (paymentId: string, status: 'verified' | 'rejected', verifiedBy?: string) => {
  if (!hasSupabase()) {
    const payment = memoryPayments.find((p) => p.id === paymentId);
    if (!payment) return null;
    payment.status = status;
    if (status === 'verified') await createEnrollment(payment.userId, payment.courseId);
    return payment;
  }
  const rows = await sbFetch<any[]>(`payments?id=eq.${encodeURIComponent(paymentId)}`, {
    method: 'PATCH',
    body: JSON.stringify({ status, verified_by: verifiedBy, verified_at: status === 'verified' ? now() : null }),
  });
  const payment = rows[0] ? mapPayment(rows[0]) : null;
  if (payment && status === 'verified') await createEnrollment(payment.userId, payment.courseId).catch(() => null);
  return payment;
};

export const listSubmissions = async (role: UserRole, userId: string) => {
  if (!hasSupabase()) return role === 'teacher' || role === 'admin' ? memorySubmissions : memorySubmissions.filter((s) => s.studentId === userId);
  const filter = role === 'teacher' || role === 'admin' ? '' : `&student_id=eq.${encodeURIComponent(userId)}`;
  const rows = await sbFetch<any[]>(`submissions?select=*&order=created_at.desc${filter}`);
  return rows.map(mapSubmission);
};

export const createSubmissionRecord = async (input: Omit<ApiSubmission, 'id' | 'createdAt' | 'status'>) => {
  if (!hasSupabase()) {
    const submission: ApiSubmission = { ...input, id: `sub-${Date.now()}`, status: 'pending', createdAt: now() };
    memorySubmissions.unshift(submission);
    return submission;
  }
  const rows = await sbFetch<any[]>('submissions', {
    method: 'POST',
    body: JSON.stringify({ course_id: input.courseId, module_id: input.moduleId, student_id: input.studentId, answer_text: input.answerText, file_urls: input.fileUrls }),
  });
  return mapSubmission(rows[0]);
};

export const gradeSubmissionRecord = async (id: string, input: { score: number; feedback: string; resubmit?: boolean }) => {
  const status = input.resubmit ? 'resubmit' : 'graded';
  if (!hasSupabase()) {
    const sub = memorySubmissions.find((s) => s.id === id);
    if (!sub) return null;
    sub.status = status;
    sub.score = input.score;
    sub.teacherFeedback = input.feedback;
    return sub;
  }
  const rows = await sbFetch<any[]>(`submissions?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify({ status, score: input.score, teacher_feedback: input.feedback, graded_at: now() }),
  });
  return rows[0] ? mapSubmission(rows[0]) : null;
};

export const createSecurityLog = async (input: { userId?: string; event: string; severity: string; ipAddress?: string; device?: string; metadata?: any }) => {
  if (!hasSupabase()) {
    const log = { id: `sec-${Date.now()}`, ...input, createdAt: now() };
    memorySecurityLogs.unshift(log);
    return log;
  }
  const rows = await sbFetch<any[]>('security_logs', {
    method: 'POST',
    body: JSON.stringify({ user_id: input.userId, event: input.event, severity: input.severity, ip_address: input.ipAddress, device: input.device, metadata: input.metadata || {} }),
  });
  return rows[0];
};

export const getAdminSummary = async () => {
  const [courses, payments, submissions] = await Promise.all([listCourses(true), listPayments(), listSubmissions('admin', 'admin')]);
  return {
    users: hasSupabase() ? (await sbFetch<any[]>('profiles?select=id')).length : memoryUsers.length,
    coursesTotal: courses.length,
    pendingCourses: courses.filter((c) => c.status === 'pending_review').length,
    pendingPayments: payments.filter((p) => p.status === 'pending').length,
    pendingSubmissions: submissions.filter((s) => s.status === 'pending').length,
    securityAlerts: memorySecurityLogs.length,
  };
};

export const storageMode = () => (hasSupabase() ? 'supabase_persistent' : 'memory_fallback');
