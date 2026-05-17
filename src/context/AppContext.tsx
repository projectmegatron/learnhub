import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AuthSession, Course, DemoAccount, RecordedAsset, SecurityLog, Submission, User, UserRole } from '../types';
import { mockCourses, mockCurrentUser, mockSecurityLogs, mockStudioAssets, mockSubmissions } from '../data/mockData';
import { authApi, lmsApi } from '../services/apiClient';
import confetti from 'canvas-confetti';

interface AppContextType {
  user: User;
  users: User[];
  authSession: AuthSession;
  demoAccounts: DemoAccount[];
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; message: string }>;
  loginAsDemo: (role: UserRole) => Promise<void>;
  logout: () => void;
  setUserRole: (role: UserRole) => void;
  canAccessPage: (page: string, role?: UserRole | null) => boolean;
  lang: 'en' | 'bn';
  setLang: (lang: 'en' | 'bn') => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
  selectedCourse: Course | null;
  setSelectedCourse: (course: Course | null) => void;
  selectedLessonId: string | null;
  setSelectedLessonId: (id: string | null) => void;
  courses: Course[];
  submissions: Submission[];
  securityLogs: SecurityLog[];
  studioAssets: RecordedAsset[];
  enrollCourse: (courseId: string) => void;
  completeLesson: (lessonId: string) => void;
  submitWrittenAnswer: (sub: Omit<Submission, 'id' | 'status' | 'submittedAt' | 'studentName' | 'studentAvatar'>) => void;
  gradeSubmission: (id: string, score: number, rubric: { codeQuality: number; completeness: number; bestPractices: number }, feedback: string, resubmit: boolean) => void;
  addSecurityLog: (log: Omit<SecurityLog, 'id' | 'timestamp'>) => void;
  addStudioAsset: (asset: Omit<RecordedAsset, 'id' | 'createdAt'>) => void;
  deleteStudioAsset: (id: string) => void;
  createCourse: (newCourse: Course) => void;
  triggerConfetti: () => void;
}

const guestUser: User = {
  id: 'guest',
  name: 'Guest Visitor',
  email: 'guest@learnhub.local',
  phone: '+880 0000-000000',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  enrolledCourseIds: [],
  wishlistCourseIds: [],
  completedLessonIds: [],
  passedQuizIds: [],
  passedModuleIds: [],
  ipAddress: 'Demo IP',
  deviceInfo: 'Guest Browser',
  activeSessionsCount: 0,
  permissions: ['browse_courses', 'view_free_preview'],
};

const demoAccounts: DemoAccount[] = [
  {
    role: 'student',
    email: 'student@learnhub.test',
    password: 'demo123',
    label: 'Student Demo',
    description: 'কোর্স দেখা, ফ্রি মডিউল, MCQ, written submission ও certificate journey পরীক্ষা করুন।',
  },
  {
    role: 'teacher',
    email: 'teacher@learnhub.test',
    password: 'demo123',
    label: 'Teacher Demo',
    description: 'Course builder, teacher studio, AI agents, submission marking এবং video workflow দেখুন।',
  },
  {
    role: 'admin',
    email: 'admin@learnhub.test',
    password: 'demo123',
    label: 'Admin Demo',
    description: 'RBAC, course approval, fraud/copyright alert, payment review এবং platform command center দেখুন।',
  },
];

const demoUsers: User[] = [
  {
    ...mockCurrentUser,
    role: 'student',
    permissions: ['browse_courses', 'view_free_preview', 'enroll_course', 'watch_paid_video', 'take_quiz', 'submit_assignment', 'view_certificate'],
    lastLoginAt: 'Today',
  },
  {
    ...mockCurrentUser,
    id: 'teacher-101',
    name: 'Adv. Md. Rahman',
    email: 'teacher@learnhub.test',
    phone: '+880 1812-555777',
    role: 'teacher',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    enrolledCourseIds: ['course-law-1'],
    completedLessonIds: [],
    permissions: ['create_course', 'record_video', 'edit_video', 'build_quiz', 'grade_submission', 'use_teacher_ai'],
    lastLoginAt: 'Today',
  },
  {
    ...mockCurrentUser,
    id: 'admin-101',
    name: 'LearnHub Admin',
    email: 'admin@learnhub.test',
    phone: '+880 1911-111222',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    enrolledCourseIds: [],
    completedLessonIds: [],
    permissions: ['manage_users', 'approve_courses', 'verify_payments', 'view_security_logs', 'manage_ai_agents', 'handle_copyright_alerts'],
    lastLoginAt: 'Today',
  },
];

const pageAccess: Record<string, UserRole[]> = {
  'student-dashboard': ['student'],
  'learning-page': ['student'],
  'teacher-dashboard': ['teacher'],
  'teacher-studio': ['teacher'],
  'admin-dashboard': ['admin'],
  'security-logs': ['admin'],
};

const defaultSession: AuthSession = {
  status: 'guest',
  userId: null,
  role: null,
  loginAt: null,
  expiresAt: null,
  accessToken: null,
  refreshToken: null,
  sessionId: null,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const getInitialSession = (): AuthSession => {
  try {
    const saved = window.localStorage.getItem('learnhub_auth_session');
    if (!saved) return defaultSession;
    const parsed = JSON.parse(saved) as AuthSession;
    if (!parsed.userId || !parsed.role || parsed.status !== 'authenticated') return defaultSession;
    return parsed;
  } catch {
    return defaultSession;
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authSession, setAuthSession] = useState<AuthSession>(getInitialSession);
  const [lang, setLang] = useState<'en' | 'bn'>('bn');
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(mockCourses[0]);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>('law-lesson-1');
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [submissions, setSubmissions] = useState<Submission[]>(mockSubmissions);
  const [securityLogs, setSecurityLogs] = useState<SecurityLog[]>(mockSecurityLogs);
  const [studioAssets, setStudioAssets] = useState<RecordedAsset[]>(mockStudioAssets);
  const [remoteUser, setRemoteUser] = useState<User | null>(null);

  const toAppUser = (apiUser: Partial<User> & { id: string; role: UserRole }): User => ({
    ...guestUser,
    id: apiUser.id,
    name: apiUser.name || guestUser.name,
    email: apiUser.email || guestUser.email,
    phone: apiUser.phone || '',
    role: apiUser.role,
    avatar: apiUser.avatar || guestUser.avatar,
    permissions: apiUser.permissions || [],
    enrolledCourseIds: apiUser.enrolledCourseIds || [],
    completedLessonIds: apiUser.completedLessonIds || [],
    passedQuizIds: apiUser.passedQuizIds || [],
    passedModuleIds: apiUser.passedModuleIds || [],
    lastLoginAt: apiUser.lastLoginAt,
    isSuspended: apiUser.isSuspended,
  });

  useEffect(() => {
    if (authSession.status !== 'authenticated' || !authSession.accessToken) return;
    authApi.me()
      .then((response) => {
        if (response.ok && response.user) setRemoteUser(toAppUser(response.user));
      })
      .catch(() => {
        // Keep local state if API is temporarily unreachable.
      });
  }, [authSession.status, authSession.accessToken]);

  const user = useMemo(() => {
    if (authSession.status !== 'authenticated' || !authSession.userId) return guestUser;
    return remoteUser || demoUsers.find((u) => u.id === authSession.userId) || guestUser;
  }, [authSession, remoteUser]);

  const isAuthenticated = authSession.status === 'authenticated';

  const persistSession = (nextSession: AuthSession) => {
    setAuthSession(nextSession);
    try {
      window.localStorage.setItem('learnhub_auth_session', JSON.stringify(nextSession));
    } catch {
      // localStorage may be unavailable in private browsing; keep state in memory.
    }
  };

  const loginAsDemo = async (role: UserRole) => {
    const account = demoAccounts.find((acc) => acc.role === role) || demoAccounts[0];
    await login(account.email, account.password);
  };

  const persistJwtSession = (apiUser: Partial<User> & { id: string; role: UserRole }, accessToken?: string, refreshToken?: string, sessionId?: string) => {
    setRemoteUser(toAppUser(apiUser));
    const now = new Date();
    persistSession({
      status: 'authenticated',
      userId: apiUser.id,
      role: apiUser.role,
      loginAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + 1000 * 60 * 60 * 8).toISOString(),
      accessToken: accessToken || null,
      refreshToken: refreshToken || null,
      sessionId: sessionId || null,
      authProvider: accessToken ? 'jwt_api' : 'local_demo',
    });
    if (apiUser.role === 'student') setCurrentPage('student-dashboard');
    if (apiUser.role === 'teacher') setCurrentPage('teacher-dashboard');
    if (apiUser.role === 'admin') setCurrentPage('admin-dashboard');
    triggerConfetti();
  };

  const login = async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    try {
      const response = await authApi.login(normalizedEmail, password);
      if (response.ok && response.user) {
        persistJwtSession(response.user, response.accessToken, response.refreshToken, response.sessionId);
        return { ok: true, message: `JWT login successful as ${response.user.role}` };
      }
      return { ok: false, message: response.message || 'Login failed' };
    } catch (error) {
      // Local/Vite preview fallback. On Vercel this path uses real /api/auth/login JWT endpoint.
      const account = demoAccounts.find((acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === password);
      if (!account) return { ok: false, message: 'Invalid credentials. API unavailable and no local fallback matched.' };
      const demoUser = demoUsers.find((u) => u.role === account.role) || demoUsers[0];
      persistJwtSession({ id: demoUser.id, role: demoUser.role });
      return { ok: true, message: `Local fallback login as ${account.role}. Vercel deployment will use JWT API.` };
    }
  };

  const logout = () => {
    setRemoteUser(null);
    persistSession(defaultSession);
    setCurrentPage('home');
  };

  const setUserRole = (role: UserRole) => {
    loginAsDemo(role);
  };

  const canAccessPage = (page: string, role: UserRole | null = authSession.role) => {
    const allowedRoles = pageAccess[page];
    if (!allowedRoles) return true;
    if (!role) return false;
    return allowedRoles.includes(role);
  };

  const enrollCourse = (courseId: string) => {
    if (!isAuthenticated) {
      setCurrentPage('auth');
      return;
    }
    lmsApi.enroll(courseId, { method: 'manual_bkash' }).catch(() => null);
    if (!user.enrolledCourseIds.includes(courseId)) {
      const nextEnrolled = [...user.enrolledCourseIds, courseId];
      setRemoteUser({ ...user, enrolledCourseIds: nextEnrolled });
      demoUsers.forEach((u) => {
        if (u.id === user.id) u.enrolledCourseIds = nextEnrolled;
      });
      setAuthSession((prev) => ({ ...prev }));
      triggerConfetti();
    }
  };

  const completeLesson = (lessonId: string) => {
    if (!isAuthenticated) {
      setCurrentPage('auth');
      return;
    }
    if (!user.completedLessonIds.includes(lessonId)) {
      demoUsers.forEach((u) => {
        if (u.id === user.id) u.completedLessonIds = [...u.completedLessonIds, lessonId];
      });
      setAuthSession((prev) => ({ ...prev }));
      triggerConfetti();
    }
  };

  const submitWrittenAnswer = (sub: Omit<Submission, 'id' | 'status' | 'submittedAt' | 'studentName' | 'studentAvatar'>) => {
    if (!isAuthenticated || user.role !== 'student') {
      setCurrentPage('auth');
      return;
    }
    const newSubmission: Submission = {
      ...sub,
      id: `sub-${Date.now()}`,
      studentName: user.name,
      studentAvatar: user.avatar,
      submittedAt: new Date().toISOString(),
      status: 'pending',
    };
    lmsApi.submitAssignment({ courseId: sub.courseId, moduleId: sub.moduleId, answerText: sub.textAnswer, fileUrls: sub.fileUrl ? [sub.fileUrl] : [] }).catch(() => null);
    setSubmissions((prev) => [newSubmission, ...prev]);
  };

  const gradeSubmission = (
    id: string,
    score: number,
    rubric: { codeQuality: number; completeness: number; bestPractices: number },
    feedback: string,
    resubmit: boolean
  ) => {
    if (user.role !== 'teacher') return;
    lmsApi.gradeSubmission({ submissionId: id, score, feedback, resubmit }).catch(() => null);
    setSubmissions((prev) =>
      prev.map((sub) =>
        sub.id === id
          ? {
              ...sub,
              status: resubmit ? 'resubmit' : 'graded',
              score,
              rubricScores: rubric,
              teacherFeedback: feedback,
            }
          : sub
      )
    );
  };

  const addSecurityLog = (log: Omit<SecurityLog, 'id' | 'timestamp'>) => {
    const newLog: SecurityLog = {
      ...log,
      id: `sec-${Date.now()}`,
      timestamp: 'Just now',
    };
    setSecurityLogs((prev) => [newLog, ...prev]);
  };

  const addStudioAsset = (asset: Omit<RecordedAsset, 'id' | 'createdAt'>) => {
    if (user.role !== 'teacher') return;
    const newAsset: RecordedAsset = {
      ...asset,
      id: `rec-${Date.now()}`,
      createdAt: 'Today',
    };
    setStudioAssets((prev) => [newAsset, ...prev]);
  };

  const deleteStudioAsset = (id: string) => {
    if (user.role !== 'teacher') return;
    setStudioAssets((prev) => prev.filter((a) => a.id !== id));
  };

  const createCourse = (newCourse: Course) => {
    if (user.role !== 'teacher') return;
    lmsApi.createCourse({
      title: newCourse.title,
      banglaTitle: newCourse.banglaTitle,
      category: newCourse.category,
      price: newCourse.price,
      freePreviewModuleCount: newCourse.freePreviewModuleCount || 1,
      freePreviewLessonCount: newCourse.freePreviewLessonCount || 3,
    }).catch(() => null);
    setCourses((prev) => [newCourse, ...prev]);
    triggerConfetti();
  };

  const triggerConfetti = () => {
    try {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch {
      // Canvas may be blocked in some browsers.
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        users: demoUsers,
        authSession,
        demoAccounts,
        isAuthenticated,
        login,
        loginAsDemo,
        logout,
        setUserRole,
        canAccessPage,
        lang,
        setLang,
        currentPage,
        setCurrentPage,
        selectedCourse,
        setSelectedCourse,
        selectedLessonId,
        setSelectedLessonId,
        courses,
        submissions,
        securityLogs,
        studioAssets,
        enrollCourse,
        completeLesson,
        submitWrittenAnswer,
        gradeSubmission,
        addSecurityLog,
        addStudioAsset,
        deleteStudioAsset,
        createCourse,
        triggerConfetti,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
