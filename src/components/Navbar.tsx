import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { GraduationCap, Video, ShieldCheck, ShoppingBag, Globe, Bell, Sparkles, BookOpen } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, setUserRole, lang, setLang, currentPage, setCurrentPage, securityLogs } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);

  const t = {
    appTitle: lang === 'en' ? 'LearnHub Academy' : 'লার্নহাব একাডেমি',
    bootcamp: lang === 'en' ? 'Bootcamp Mode' : 'বুটক্যাম্প মোড',
    marketplace: lang === 'en' ? 'Marketplace' : 'মার্কেটপ্লেস',
    studio: lang === 'en' ? 'Teacher Studio' : 'শিক্ষক স্টুডিও',
    security: lang === 'en' ? 'Security Shield' : 'নিরাপত্তা মনিটর',
    role: lang === 'en' ? 'Switch Role:' : 'রোল পরিবর্তন:',
  };

  const recentAlerts = securityLogs.slice(0, 3);

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
                {t.appTitle}
              </span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full">
                LMS + Secure Stream
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage('home')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'home' ? 'bg-slate-800 text-indigo-400 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>{lang === 'en' ? 'Home' : 'হোম'}</span>
              </div>
            </button>
            <button
              onClick={() => setCurrentPage('courses-bootcamp')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'courses-bootcamp' ? 'bg-indigo-900/50 text-indigo-300 border border-indigo-500/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>{t.bootcamp}</span>
              </div>
            </button>
            <button
              onClick={() => setCurrentPage('courses-market')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'courses-market' ? 'bg-purple-900/50 text-purple-300 border border-purple-500/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-purple-400" />
                <span>{t.marketplace}</span>
              </div>
            </button>
            <button
              onClick={() => setCurrentPage('teacher-studio')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'teacher-studio' ? 'bg-pink-900/50 text-pink-300 border border-pink-500/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Video className="w-4 h-4 text-pink-400" />
                <span>{t.studio}</span>
              </div>
            </button>
            <button
              onClick={() => setCurrentPage('security-logs')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'security-logs' ? 'bg-emerald-900/50 text-emerald-300 border border-emerald-500/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{t.security}</span>
              </div>
            </button>
          </nav>

          {/* Right Section: Role Switcher, Language & Profile */}
          <div className="flex items-center space-x-3">
            
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg relative"
              >
                <Bell className="w-5 h-5" />
                {securityLogs.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full animate-pulse" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-200">Security & LMS Notifications</span>
                    <span className="text-xs text-rose-400 font-mono bg-rose-950 px-2 py-0.5 rounded border border-rose-800">DRM Live</span>
                  </div>
                  <div className="divide-y divide-slate-800 max-h-72 overflow-y-auto">
                    {recentAlerts.map((log) => (
                      <div key={log.id} className="p-3 hover:bg-slate-800/60 transition-colors text-xs space-y-1">
                        <div className="flex items-center justify-between font-semibold">
                          <span className={log.severity === 'danger' ? 'text-rose-400' : log.severity === 'warning' ? 'text-amber-400' : 'text-indigo-400'}>
                            [{log.event}]
                          </span>
                          <span className="text-slate-500">{log.timestamp}</span>
                        </div>
                        <p className="text-slate-300 font-mono">{log.studentName} - {log.courseTitle}</p>
                        <p className="text-slate-400 text-[10px]">IP: {log.ipAddress} | {log.device}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-2 text-center border-t border-slate-800">
                    <button
                      onClick={() => { setShowNotifications(false); setCurrentPage('security-logs'); }}
                      className="text-xs text-indigo-400 hover:underline"
                    >
                      View All Security & DRM Logs
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors border border-slate-700"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>{lang === 'en' ? 'বাংলা' : 'English'}</span>
            </button>

            {/* Role Selector Dropdown */}
            <div className="flex items-center space-x-1 bg-slate-900 border border-slate-800 rounded-xl p-1">
              {(['student', 'teacher', 'admin'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setUserRole(r)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg capitalize transition-all ${
                    user.role === r
                      ? r === 'admin'
                        ? 'bg-rose-600 text-white shadow'
                        : r === 'teacher'
                        ? 'bg-purple-600 text-white shadow'
                        : 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* User Profile Button */}
            <button
              onClick={() => {
                if (user.role === 'student') setCurrentPage('student-dashboard');
                else if (user.role === 'teacher') setCurrentPage('teacher-dashboard');
                else setCurrentPage('admin-dashboard');
              }}
              className="flex items-center space-x-2 pl-2"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-9 h-9 rounded-xl object-cover ring-2 ring-indigo-500/50"
              />
              <div className="hidden lg:block text-left text-xs">
                <p className="font-semibold text-slate-200">{user.name}</p>
                <p className="text-slate-400 capitalize">{user.role} Mode</p>
              </div>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
