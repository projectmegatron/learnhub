export type UserRole = 'student' | 'teacher' | 'admin';
export type AuthStatus = 'guest' | 'authenticated';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  enrolledCourseIds: string[];
  wishlistCourseIds: string[];
  completedLessonIds: string[];
  passedQuizIds: string[];
  passedModuleIds: string[];
  ipAddress: string;
  deviceInfo: string;
  activeSessionsCount: number;
  permissions?: string[];
  isSuspended?: boolean;
  lastLoginAt?: string;
}

export interface AuthSession {
  status: AuthStatus;
  userId: string | null;
  role: UserRole | null;
  loginAt: string | null;
  expiresAt: string | null;
  accessToken?: string | null;
  refreshToken?: string | null;
  sessionId?: string | null;
  authProvider?: 'jwt_api' | 'local_demo';
}

export interface DemoAccount {
  role: UserRole;
  email: string;
  password: string;
  label: string;
  description: string;
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'single' | 'multiple' | 'true_false' | 'code';
  codeSnippet?: string;
  options: QuizOption[];
  explanation: string;
  points: number;
}

export interface Quiz {
  id: string;
  lessonId: string;
  title: string;
  questions: QuizQuestion[];
  minPassPercentage: number;
}

export interface WrittenQuestion {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  rubric: {
    codeQuality: number; // max points
    completeness: number;
    bestPractices: number;
  };
}

export interface Submission {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  courseId: string;
  moduleId: string;
  writtenQuestionId: string;
  submittedAt: string;
  textAnswer: string;
  fileUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  status: 'pending' | 'graded' | 'resubmit';
  score?: number;
  rubricScores?: {
    codeQuality: number;
    completeness: number;
    bestPractices: number;
  };
  teacherFeedback?: string;
}

export interface VideoBookmark {
  id: string;
  timeSeconds: number;
  label: string;
}

export interface StudentNote {
  id: string;
  lessonId: string;
  timeSeconds: number;
  text: string;
  createdAt: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  duration: string;
  videoUrl: string;
  isLocked: boolean;
  quizId?: string;
  summary: string;
  resources: { name: string; url: string }[];
}

export interface Module {
  id: string;
  milestoneId: string;
  title: string;
  order: number;
  lessons: Lesson[];
  writtenQuestion?: WrittenQuestion;
  isLocked: boolean;
}

export interface Milestone {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  modules: Module[];
  isLocked: boolean;
}

export interface Review {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Course {
  id: string;
  title: string;
  banglaTitle: string;
  slug: string;
  mode: 'bootcamp' | 'marketplace';
  category: string;
  instructor: {
    id: string;
    name: string;
    title: string;
    avatar: string;
    bio: string;
    rating: number;
    studentsCount: number;
  };
  price: number;
  originalPrice: number;
  thumbnail: string;
  rating: number;
  reviewCount: number;
  enrolledCount: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  outcomes: string[];
  requirements: string[];
  milestones: Milestone[];
  reviews: Review[];
  announcements: { id: string; title: string; date: string; content: string }[];
  faqs: { question: string; answer: string }[];
  certificateRule: string;
  freePreviewModuleCount?: number;
  freePreviewLessonCount?: number;
  freePreviewNote?: string;
}


export interface SecurityLog {
  id: string;
  timestamp: string;
  studentName: string;
  studentEmail: string;
  courseTitle: string;
  lessonTitle: string;
  event: 'DRM_VERIFIED' | 'TOKEN_EXPIRED' | 'DEV_TOOLS_DETECTED' | 'SCREEN_RECORD_ATTEMPT' | 'IP_ANOMALY' | 'RIGHT_CLICK_BLOCKED';
  ipAddress: string;
  device: string;
  severity: 'info' | 'warning' | 'danger';
}

export interface RecordedAsset {
  id: string;
  title: string;
  createdAt: string;
  duration: string;
  videoUrl: string;
  status: 'raw' | 'editing' | 'ready';
  thumbnail: string;
  subtitlesGenerated?: boolean;
}
