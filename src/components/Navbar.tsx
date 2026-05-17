import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bell, BookOpen, GraduationCap, Globe, LogIn, LogOut, ShieldCheck, ShoppingBag, Sparkles, UserRoundCheck, Video } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, lang, setLang, currentPage, setCurrentPage, securityLogs, isAuthenticated, logout } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);

  const t = {
    appTitle: lang === 'en' ? 'LearnHub Academy' : 'লার্নহাব একাডেমি',
    bootcamp: lang === 'en' ? 'Bootcamp' : 'বুটক্যাম্প',
    marketplace: lang === 'en' ? 'Marketplace' : 'মার্কেটপ্লেস',
    studio: lang === 'en' ? 'Teacher' : 'শিক্ষক',
    security: lang === 'en' ? 'Admin' : 'এডমিন',
  };

  const recentAlerts = securityLogs.slice(0, 3);
  const dashboardPage = user.role === 'student' ? 'student-dashboard' : user.role === 'teacher' ? 'teacher-dashboard' : 'admin-dashboard';

  const navButtonClass = (page: string) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      currentPage === page ? 'bg-slate-800 text-indigo-300' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <div className="flex items-center space-x-3 cursor-pointer shrink-0" onClick={() => setCurrentPage('home')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
                {t.appTitle}
              </span>
              <span className="hidden lg:inline-block ml-2 px-2 py-0.5 text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full">
                Law-first LMS
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            <button onClick={() => setCurrentPage('home')} className={navButtonClass('home')}>
              <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> Home</span>
            </button>
            <button onClick={() => setCurrentPage('courses-bootcamp')} className={navButtonClass('courses-bootcamp')}>
              <span className="flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-indigo-400" /> {t.bootcamp}</span>
            </button>
            <button onClick={() => setCurrentPage('courses-market')} className={navButtonClass('courses-market')}>
              <span className="flex items-center gap-1.5"><ShoppingBag className="w-4 h-4 text-purple-400" /> {t.marketplace}</span>
            </button>
            {isAuthenticated && user.role === 'teacher' && (
              <button onClick={() => setCurrentPage('teacher-dashboard')} className={navButtonClass('teacher-dashboard')}>
                <span className="flex items-center gap-1.5"><Video className="w-4 h-4 text-pink-400" /> {t.studio}</span>
              </button>
            )}
            {isAuthenticated && user.role === 'admin' && (
              <button onClick={() => setCurrentPage('admin-dashboard')} className={navButtonClass('admin-dashboard')}>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> {t.security}</span>
              </button>
            )}
          </nav>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg relative"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {securityLogs.length > 0 && <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full animate-pulse" />}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-200">Security & LMS Notifications</span>
                    <span className="text-xs text-rose-400 font-mono bg-rose-950 px-2 py-0.5 rounded border border-rose-800">Live</span>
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
                      onClick={() => { setShowNotifications(false); setCurrentPage(isAuthenticated && user.role === 'admin' ? 'security-logs' : 'auth'); }}
                      className="text-xs text-indigo-400 hover:underline"
                    >
                      View all alerts
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors border border-slate-700"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>{lang === 'en' ? 'বাংলা' : 'English'}</span>
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(dashboardPage)}
                  className="flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-2xl py-1.5 pl-2 pr-3 hover:bg-slate-800 transition-colors"
                >
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-xl object-cover ring-2 ring-indigo-500/50" />
                  <div className="hidden lg:block text-left text-xs">
                    <p className="font-semibold text-slate-200">{user.name}</p>
                    <p className="text-slate-400 capitalize">{user.role} • RBAC</p>
                  </div>
                </button>
                <button onClick={logout} className="p-2 rounded-xl bg-slate-800 hover:bg-rose-900/60 text-slate-300 hover:text-white border border-slate-700" title="Logout">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setCurrentPage('auth')}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-500/20"
              >
                <LogIn className="w-4 h-4" /> Login
              </button>
            )}
          </div>
        </div>
      </div>

      {isAuthenticated && (
        <div className="border-t border-slate-900 bg-slate-950/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5"><UserRoundCheck className="w-3.5 h-3.5 text-emerald-400" /> Logged in as <b className="text-slate-200 capitalize">{user.role}</b></span>
            <span className="hidden sm:inline font-mono">Permissions: {(user.permissions || []).slice(0, 4).join(' • ')}</span>
          </div>
        </div>
      )}
    </header>
  );
};
