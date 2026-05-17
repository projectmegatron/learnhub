import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { CourseCatalog } from './pages/CourseCatalog';
import { CourseDetails } from './pages/CourseDetails';
import { StudentDashboard } from './pages/StudentDashboard';
import { LearningPage } from './pages/LearningPage';
import { TeacherDashboard } from './pages/TeacherDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { AuthPage } from './pages/AuthPage';
import { AccessDenied } from './pages/AccessDenied';
import { UserRole } from './types';

const pageRoleMap: Record<string, UserRole> = {
  'student-dashboard': 'student',
  'learning-page': 'student',
  'teacher-dashboard': 'teacher',
  'teacher-studio': 'teacher',
  'admin-dashboard': 'admin',
  'security-logs': 'admin',
};

const AppContent: React.FC = () => {
  const { currentPage, isAuthenticated, canAccessPage } = useApp();

  const renderPage = () => {
    const requiredRole = pageRoleMap[currentPage];
    if (requiredRole && !isAuthenticated) {
      return <AuthPage intendedPage={currentPage} intendedRole={requiredRole} />;
    }
    if (requiredRole && !canAccessPage(currentPage)) {
      return <AccessDenied page={currentPage} />;
    }

    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'auth':
        return <AuthPage />;
      case 'courses-bootcamp':
        return <CourseCatalog initialMode="bootcamp" />;
      case 'courses-market':
        return <CourseCatalog initialMode="marketplace" />;
      case 'course-details':
        return <CourseDetails />;
      case 'student-dashboard':
        return <StudentDashboard />;
      case 'learning-page':
        return <LearningPage />;
      case 'teacher-dashboard':
      case 'teacher-studio':
        return <TeacherDashboard />;
      case 'admin-dashboard':
      case 'security-logs':
        return <AdminDashboard />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
