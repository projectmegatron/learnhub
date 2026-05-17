import { ApiCourse, ApiSubmission, ApiUser, PaymentRecord, UserRole } from './types';
import { rolePermissions } from './rbac';

// MVP storage adapter
// -------------------
// This file is intentionally written as a repository layer so you can replace the in-memory arrays with
// Supabase/PostgreSQL later without changing API routes. See supabase/schema.sql and DEPLOYMENT_AUTH_JWT_BANGLA.md.

const now = () => new Date().toISOString();

// bcrypt hash for password: demo123
// Generated with bcrypt cost 10. Keep demo only; create real users with /api/auth/register.
export const DEMO_PASSWORD_HASH = '$2a$10$wt3o7vKNMn.1lp2Bq7/7M.519KzhoEH1Fz0BV8Epn.lcU/nE66VQy';

export const users: ApiUser[] = [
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

export const courses: ApiCourse[] = [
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

export const submissions: ApiSubmission[] = [];
export const payments: PaymentRecord[] = [];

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

export const findUserByEmail = (email: string) => users.find((u) => u.email.toLowerCase() === email.toLowerCase());
export const findUserById = (id: string) => users.find((u) => u.id === id);

export const createUser = (input: { name: string; email: string; phone: string; role?: UserRole; passwordHash: string }) => {
  const role = input.role || 'student';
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
  users.push(user);
  return user;
};
