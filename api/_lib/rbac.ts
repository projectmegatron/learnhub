import { Permission, UserRole } from './types';

export const rolePermissions: Record<UserRole, Permission[]> = {
  student: ['browse_courses', 'view_free_preview', 'enroll_course', 'watch_paid_video', 'take_quiz', 'submit_assignment', 'view_certificate'],
  teacher: ['create_course', 'record_video', 'edit_video', 'build_quiz', 'grade_submission', 'use_teacher_ai'],
  admin: ['manage_users', 'approve_courses', 'verify_payments', 'view_security_logs', 'manage_ai_agents', 'handle_copyright_alerts'],
};

export const routePolicy = {
  createCourse: ['teacher'] as UserRole[],
  gradeSubmission: ['teacher'] as UserRole[],
  verifyPayment: ['admin'] as UserRole[],
  adminDashboard: ['admin'] as UserRole[],
  aiAdmin: ['admin'] as UserRole[],
  aiTeacher: ['teacher'] as UserRole[],
};

export const hasRole = (role: UserRole, allowed: UserRole[]) => allowed.includes(role);
export const hasPermission = (permissions: Permission[], permission: Permission) => permissions.includes(permission);
