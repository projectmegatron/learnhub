import React, { createContext, useContext, useState } from 'react';
import { Course, SecurityLog, Submission, User, UserRole, RecordedAsset } from '../types';
import { mockCourses, mockCurrentUser, mockSecurityLogs, mockStudioAssets, mockSubmissions } from '../data/mockData';
import confetti from 'canvas-confetti';

interface AppContextType {
  user: User;
  setUserRole: (role: UserRole) => void;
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

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(mockCurrentUser);
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(mockCourses[0]);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>('lesson-1');
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [submissions, setSubmissions] = useState<Submission[]>(mockSubmissions);
  const [securityLogs, setSecurityLogs] = useState<SecurityLog[]>(mockSecurityLogs);
  const [studioAssets, setStudioAssets] = useState<RecordedAsset[]>(mockStudioAssets);

  const setUserRole = (role: UserRole) => {
    setUser((prev) => ({ ...prev, role }));
    if (role === 'student') setCurrentPage('student-dashboard');
    else if (role === 'teacher') setCurrentPage('teacher-dashboard');
    else if (role === 'admin') setCurrentPage('admin-dashboard');
  };

  const enrollCourse = (courseId: string) => {
    if (!user.enrolledCourseIds.includes(courseId)) {
      setUser((prev) => ({
        ...prev,
        enrolledCourseIds: [...prev.enrolledCourseIds, courseId],
      }));
      triggerConfetti();
    }
  };

  const completeLesson = (lessonId: string) => {
    if (!user.completedLessonIds.includes(lessonId)) {
      setUser((prev) => ({
        ...prev,
        completedLessonIds: [...prev.completedLessonIds, lessonId],
      }));
      triggerConfetti();
    }
  };

  const submitWrittenAnswer = (sub: Omit<Submission, 'id' | 'status' | 'submittedAt' | 'studentName' | 'studentAvatar'>) => {
    const newSubmission: Submission = {
      ...sub,
      id: `sub-${Date.now()}`,
      studentName: user.name,
      studentAvatar: user.avatar,
      submittedAt: new Date().toISOString(),
      status: 'pending',
    };
    setSubmissions((prev) => [newSubmission, ...prev]);
  };

  const gradeSubmission = (
    id: string,
    score: number,
    rubric: { codeQuality: number; completeness: number; bestPractices: number },
    feedback: string,
    resubmit: boolean
  ) => {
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
    const newAsset: RecordedAsset = {
      ...asset,
      id: `rec-${Date.now()}`,
      createdAt: 'Today',
    };
    setStudioAssets((prev) => [newAsset, ...prev]);
  };

  const deleteStudioAsset = (id: string) => {
    setStudioAssets((prev) => prev.filter((a) => a.id !== id));
  };

  const createCourse = (newCourse: Course) => {
    setCourses((prev) => [newCourse, ...prev]);
    triggerConfetti();
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // fallback
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUserRole,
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
