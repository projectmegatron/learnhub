import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DemoAccount, UserRole } from '../types';
import { BookOpenCheck, KeyRound, ShieldCheck, UserRoundCheck, Video, WandSparkles } from 'lucide-react';

interface AuthPageProps {
  intendedPage?: string;
  intendedRole?: UserRole;
}

const roleIcon: Record<UserRole, React.ReactNode> = {
  student: <BookOpenCheck className="w-5 h-5" />,
  teacher: <Video className="w-5 h-5" />,
  admin: <ShieldCheck className="w-5 h-5" />,
};

const roleGradient: Record<UserRole, string> = {
  student: 'from-indigo-600 to-purple-600',
  teacher: 'from-purple-600 to-pink-600',
  admin: 'from-rose-600 to-amber-600',
};

export const AuthPage: React.FC<AuthPageProps> = ({ intendedPage, intendedRole }) => {
  const { login, demoAccounts, setCurrentPage } = useApp();
  const [email, setEmail] = useState('student@learnhub.test');
  const [password, setPassword] = useState('demo123');
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDemoClick = async (account: DemoAccount) => {
    setLoading(true);
    const result = await login(account.email, account.password);
    setMessage(result.message);
    setLoading(false);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    const result = await login(email, password);
    setMessage(result.message);
    setLoading(false);
  };

  const recommended = intendedRole ? demoAccounts.find((account) => account.role === intendedRole) : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 space-y-8 shadow-2xl">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 text-xs font-bold">
              <KeyRound className="w-4 h-4" /> JWT Authentication + RBAC
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              Login করে আপনার সঠিক journey শুরু করুন
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              এখন Student, Teacher এবং Admin আলাদা RBAC guard দিয়ে protected। Vercel deployment-এ /api/auth/login থেকে JWT access token/refresh token issue হবে; local preview-তে fallback demo চলবে।
            </p>
            {intendedPage && (
              <div className="bg-amber-950/40 border border-amber-800/70 rounded-2xl p-4 text-xs text-amber-200">
                আপনি <span className="font-mono text-white">{intendedPage}</span> খুলতে চেয়েছিলেন। এই পেজ দেখতে আগে সঠিক role দিয়ে login করুন।
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button type="submit" className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2">
              <UserRoundCheck className="w-5 h-5" /> {loading ? 'Logging in...' : 'Login with JWT'}
            </button>
            {message && <p className="text-xs text-amber-300 bg-amber-950/40 border border-amber-800 rounded-xl px-4 py-3">{message}</p>}
          </form>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs text-slate-400 space-y-1 font-mono">
            <p className="text-slate-200 font-bold">Seeded JWT Credentials</p>
            <p>student@learnhub.test / demo123</p>
            <p>teacher@learnhub.test / demo123</p>
            <p>admin@learnhub.test / demo123</p>
          </div>
        </div>

        <div className="space-y-5">
          {recommended && (
            <div className="bg-emerald-950/40 border border-emerald-700 rounded-3xl p-5 text-sm text-emerald-100 flex items-start gap-3">
              <WandSparkles className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Recommended login: {recommended.label}</p>
                <p className="text-xs text-emerald-200/80 mt-1">{recommended.description}</p>
              </div>
            </div>
          )}

          {demoAccounts.map((account) => (
            <button
              key={account.role}
              disabled={loading}
              onClick={() => handleDemoClick(account)}
              className="w-full text-left bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/40 rounded-3xl p-6 transition-all shadow-xl group"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${roleGradient[account.role]} text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
                  {roleIcon[account.role]}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-black text-white">{account.label}</h3>
                    <span className="text-[10px] uppercase tracking-wider font-mono text-emerald-300 border border-emerald-700/60 rounded-full px-2 py-1">JWT {account.role}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{account.description}</p>
                  <p className="text-[11px] text-indigo-300 font-mono">{account.email} / {account.password}</p>
                </div>
              </div>
            </button>
          ))}

          <button onClick={() => setCurrentPage('home')} className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold">
            আগে homepage/course catalog দেখুন
          </button>
        </div>
      </div>
    </div>
  );
};
