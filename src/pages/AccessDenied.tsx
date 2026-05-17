import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert } from 'lucide-react';

export const AccessDenied: React.FC<{ page: string }> = ({ page }) => {
  const { user, logout, setCurrentPage } = useApp();

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
      <div className="w-20 h-20 mx-auto rounded-3xl bg-rose-500/15 border border-rose-500/30 text-rose-300 flex items-center justify-center">
        <ShieldAlert className="w-10 h-10" />
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-white">Access blocked by RBAC</h1>
        <p className="text-sm text-slate-400">
          আপনি <span className="font-mono text-white">{user.role}</span> role দিয়ে login আছেন, কিন্তু <span className="font-mono text-white">{page}</span> পেজে এই role-এর permission নেই।
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button onClick={() => setCurrentPage(user.role === 'student' ? 'student-dashboard' : user.role === 'teacher' ? 'teacher-dashboard' : 'admin-dashboard')} className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
          আমার dashboard-এ যান
        </button>
        <button onClick={logout} className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold">
          অন্য role দিয়ে login করুন
        </button>
      </div>
    </div>
  );
};
