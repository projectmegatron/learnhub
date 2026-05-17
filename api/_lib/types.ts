export type UserRole = 'student' | 'teacher' | 'admin';

export type Permission =
  | 'browse_courses'
  | 'view_free_preview'
  | 'enroll_course'
  | 'watch_paid_video'
  | 'take_quiz'
  | 'submit_assignment'
  | 'view_certificate'
  | 'create_course'
  | 'record_video'
  | 'edit_video'
  | 'build_quiz'
  | 'grade_submission'
  | 'use_teacher_ai'
  | 'manage_users'
  | 'approve_courses'
  | 'verify_payments'
  | 'view_security_logs'
  | 'manage_ai_agents'
  | 'handle_copyright_alerts';

export interface ApiUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  passwordHash: string;
  permissions: Permission[];
  enrolledCourseIds: string[];
  completedLessonIds: string[];
  passedQuizIds: string[];
  passedModuleIds: string[];
  isSuspended: boolean;
  createdAt: string;
  lastLoginAt?: string;
}

export interface ApiCourse {
  id: string;
  title: string;
  banglaTitle: string;
  category: string;
  price: number;
  status: 'draft' | 'pending_review' | 'approved' | 'rejected';
  ownerTeacherId: string;
  freePreviewModuleCount: number;
  freePreviewLessonCount: number;
  isPublished: boolean;
  createdAt: string;
}

export interface ApiSubmission {
  id: string;
  courseId: string;
  moduleId: string;
  studentId: string;
  answerText: string;
  fileUrls: string[];
  status: 'pending' | 'graded' | 'resubmit';
  score?: number;
  teacherFeedback?: string;
  createdAt: string;
}

export interface PaymentRecord {
  id: string;
  userId: string;
  courseId: string;
  amount: number;
  method: 'manual_bkash' | 'manual_nagad' | 'sslcommerz' | 'free';
  trxId?: string;
  status: 'pending' | 'verified' | 'rejected';
  createdAt: string;
}

export interface AuthClaims {
  sub: string;
  role: UserRole;
  permissions: Permission[];
  sessionId: string;
  tokenType: 'access' | 'refresh';
}
