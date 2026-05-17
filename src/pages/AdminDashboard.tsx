import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Users, DollarSign, Activity, AlertOctagon, CheckCircle2, Search, XCircle, RefreshCw, Key, ShieldAlert, Bot } from 'lucide-react';
import { AIAgentCenter } from '../components/AIAgentCenter';
import { RoleJourney } from '../components/RoleJourney';

export const AdminDashboard: React.FC = () => {
  const { securityLogs, courses } = useApp();
  const [activeTab, setActiveTab] = useState<'security' | 'users' | 'courses' | 'forensics' | 'ai'>('security');

  // Forensic Watermark simulation
  const [forensicInput, setForensicInput] = useState('');
  const [forensicResult, setForensicResult] = useState<any>(null);
  const [forensicLoading, setForensicLoading] = useState(false);

  const handleForensicScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forensicInput.trim()) return;
    setForensicLoading(true);
    setForensicResult(null);

    setTimeout(() => {
      setForensicLoading(false);
      setForensicResult({
        identifiedUser: 'Tanvir Ahmed',
        email: 'tanvir.dev@gmail.com',
        phone: '+880 1712-345678',
        ipAddress: '103.142.188.42',
        timestamp: 'May 04, 2026 - 14:32 BDT',
        device: 'MacBook Pro - Chrome (macOS)',
        confidence: '99.8%',
        verdict: 'LEAK IDENTIFIED - Account Automatically Suspended & Playback DRM Revoked'
      });
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-left">
      <RoleJourney role="admin" />
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-rose-500/30 rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="flex items-center space-x-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-600 flex items-center justify-center text-white shadow-xl">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-mono text-[10px] uppercase font-bold border border-rose-500/30">
              Admin & Security Command
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Platform Command Center</h1>
            <p className="text-xs text-slate-400 font-mono">Real-time DRM monitoring, piracy detection, and global LMS oversight.</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 overflow-x-auto w-full sm:w-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'security' ? 'bg-rose-600 text-white shadow-lg shadow-rose-500/25' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" /> DRM Live Logs
          </button>
          <button
            onClick={() => setActiveTab('forensics')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'forensics' ? 'bg-rose-600 text-white shadow-lg shadow-rose-500/25' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Key className="w-3.5 h-3.5" /> Forensic Watermark Decoder
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'users' ? 'bg-rose-600 text-white shadow-lg shadow-rose-500/25' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" /> Users & Instructors
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'courses' ? 'bg-rose-600 text-white shadow-lg shadow-rose-500/25' : 'text-slate-400 hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> Course Approvals
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'ai' ? 'bg-rose-600 text-white shadow-lg shadow-rose-500/25' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Bot className="w-3.5 h-3.5" /> AI Agents
          </button>
        </div>
      </div>

      {/* Top Quick Status Counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>ACTIVE HLS SESSIONS</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white font-mono">1,842</p>
          <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">DRM Encrypted</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>PIRACY ALERTS BLOCKED</span>
            <AlertOctagon className="w-4 h-4 text-rose-400 animate-pulse" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-rose-400 font-mono">24</p>
          <span className="text-[10px] text-rose-400 bg-rose-950 px-2 py-0.5 rounded border border-rose-800">Screen Record Attempts</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>TOTAL TRANSACTIONS</span>
            <DollarSign className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white font-mono">৳18,50,400</p>
          <span className="text-[10px] text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-800">SSL + bKash + Nagad</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>SERVER HEALTH</span>
            <Activity className="w-4 h-4 text-emerald-400 animate-spin" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white font-mono">99.99%</p>
          <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">CDN Cloudflare Stream</span>
        </div>
      </div>

      {/* Tab 1: Live Video Security Logs */}
      {activeTab === 'security' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-mono font-bold text-rose-400">Real-Time Event Stream</span>
              <h2 className="text-xl font-bold text-white mt-1">Multi-DRM & Screen Record Prevention Logs</h2>
            </div>
            <button className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 transition-colors">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Auto-Refreshing
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[11px] uppercase">
                  <th className="py-3 px-4 font-semibold">Timestamp</th>
                  <th className="py-3 px-4 font-semibold">Student Account</th>
                  <th className="py-3 px-4 font-semibold">Security Event</th>
                  <th className="py-3 px-4 font-semibold">IP Address</th>
                  <th className="py-3 px-4 font-semibold">Device Fingerprint</th>
                  <th className="py-3 px-4 font-semibold text-right">Action Taken</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {securityLogs.map((log) => {
                  let badgeStyle = 'bg-slate-800 text-slate-300 border-slate-700';
                  if (log.severity === 'danger') badgeStyle = 'bg-rose-950 text-rose-300 border-rose-800 animate-pulse';
                  if (log.severity === 'warning') badgeStyle = 'bg-amber-950 text-amber-300 border-amber-800';
                  if (log.severity === 'info') badgeStyle = 'bg-indigo-950 text-indigo-300 border-indigo-800';

                  return (
                    <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">{log.timestamp}</td>
                      <td className="py-3 px-4 font-semibold text-slate-200">{log.studentName}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border inline-block whitespace-nowrap ${badgeStyle}`}>
                          {log.event}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-400">{log.ipAddress}</td>
                      <td className="py-3 px-4 text-slate-400 truncate max-w-xs">{log.device}</td>
                      <td className="py-3 px-4 text-right">
                        {log.severity === 'danger' ? (
                          <span className="text-rose-400 font-bold bg-rose-950/60 px-2 py-1 rounded border border-rose-800">Blocked & Logged</span>
                        ) : log.severity === 'warning' ? (
                          <span className="text-amber-400 font-semibold bg-amber-950/60 px-2 py-1 rounded border border-amber-800">Warning Triggered</span>
                        ) : (
                          <span className="text-emerald-400 font-semibold bg-emerald-950/60 px-2 py-1 rounded border border-emerald-800">Token Granted</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Forensic Watermark Decoder */}
      {activeTab === 'forensics' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8 max-w-4xl mx-auto">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-rose-400 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-800">
              Anti-Piracy Forensic Watermark Analysis
            </span>
            <h2 className="text-2xl font-bold text-white mt-2">Identify Pirated Video Source</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              If you found a leaked video clip or screenshot on social media or Telegram, upload or paste the file URL below. Our forensic decoder scans invisible steganographic watermarks embedded in the HLS frames to identify the exact student account responsible.
            </p>
          </div>

          <form onSubmit={handleForensicScan} className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
              <input
                type="url"
                placeholder="Paste leaked video snippet URL or Telegram screenshot link (e.g. https://leaked-source.mp4)..."
                value={forensicInput}
                onChange={(e) => setForensicInput(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-12 pr-4 py-3.5 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <button
              type="submit"
              disabled={forensicLoading || !forensicInput.trim()}
              className="px-8 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-500/25 transition-all disabled:opacity-50"
            >
              {forensicLoading ? 'Running Deep Frame Extraction...' : 'Scan Steganographic Watermark Frames'}
            </button>
          </form>

          {forensicLoading && (
            <div className="p-12 text-center bg-slate-950 rounded-2xl border border-slate-800 space-y-4">
              <RefreshCw className="w-8 h-8 text-rose-500 animate-spin mx-auto" />
              <p className="text-xs font-mono text-slate-300">Extracting steganographic bitstream matrix across 1,200 video frames...</p>
            </div>
          )}

          {forensicResult && (
            <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-950 via-rose-950/40 to-slate-950 rounded-2xl border border-rose-500/50 space-y-6 text-left animate-in fade-in zoom-in-95 duration-300">
              <div className="flex items-center justify-between border-b border-rose-500/30 pb-4">
                <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-widest flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-rose-500 animate-bounce" /> Forensic Match Verified
                </span>
                <span className="text-xs font-mono text-slate-400">Confidence: <span className="text-emerald-400 font-bold">{forensicResult.confidence}</span></span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs text-slate-300">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Responsible Account</span>
                  <span className="text-base font-bold text-white">{forensicResult.identifiedUser}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Email Address</span>
                  <span className="text-rose-400 font-semibold">{forensicResult.email}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Registered Phone</span>
                  <span className="text-slate-200">{forensicResult.phone}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">IP Address & Location</span>
                  <span className="text-slate-200">{forensicResult.ipAddress} (Dhaka, BD)</span>
                </div>
              </div>

              <div className="p-4 bg-rose-950/80 rounded-xl border border-rose-500/50 text-xs text-rose-200 font-mono space-y-1">
                <span className="font-bold block uppercase text-white">Action Executed Automatically:</span>
                <p>{forensicResult.verdict}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 5: AI Agents */}
      {activeTab === 'ai' && (
        <AIAgentCenter role="admin" />
      )}

      {/* Tab 3: Users & Instructors */}
      {activeTab === 'users' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h2 className="text-xl font-bold text-white">Registered Users & Instructors</h2>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-slate-800 px-3 py-1.5 rounded-xl text-slate-300 font-mono">14,250 Total Students</span>
              <span className="text-xs bg-purple-950 text-purple-300 px-3 py-1.5 rounded-xl border border-purple-500/30 font-mono">35 Instructors</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-4">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" alt="Tanvir" className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <h4 className="font-bold text-white">Tanvir Ahmed</h4>
                  <p className="text-slate-400 font-mono">tanvir.dev@gmail.com • Student Portal</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-emerald-400 font-mono bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800 text-[10px]">Active</span>
                <button className="px-3 py-1 rounded bg-rose-950 text-rose-300 border border-rose-800 hover:bg-rose-900">Ban User</button>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-4">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" alt="Jhankar" className="w-10 h-10 rounded-xl object-cover ring-2 ring-purple-500" />
                <div>
                  <h4 className="font-bold text-white">Jhankar Mahbub</h4>
                  <p className="text-purple-400 font-mono">Instructor • Web Development Category</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-purple-400 font-mono bg-purple-950 px-2.5 py-1 rounded border border-purple-800 text-[10px]">Verified Teacher</span>
                <button className="px-3 py-1 rounded bg-slate-800 text-slate-300 hover:text-white">Edit Permissions</button>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-4">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80" alt="Anisul" className="w-10 h-10 rounded-xl object-cover ring-2 ring-purple-500" />
                <div>
                  <h4 className="font-bold text-white">Anisul Islam</h4>
                  <p className="text-purple-400 font-mono">Instructor • Fullstack Frameworks</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-purple-400 font-mono bg-purple-950 px-2.5 py-1 rounded border border-purple-800 text-[10px]">Verified Teacher</span>
                <button className="px-3 py-1 rounded bg-slate-800 text-slate-300 hover:text-white">Edit Permissions</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Course Approvals */}
      {activeTab === 'courses' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h2 className="text-xl font-bold text-white">Course Approval Queue</h2>
            <span className="text-xs text-amber-400 bg-amber-950 px-3 py-1 rounded-full border border-amber-800">Pending DRM QA: 0</span>
          </div>

          <div className="space-y-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex items-start space-x-4">
                  <img src={course.thumbnail} alt={course.title} className="w-24 h-16 rounded-xl object-cover" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-slate-800 font-mono text-[10px] text-slate-300 uppercase">{course.mode}</span>
                      <h4 className="text-base font-bold text-white">{course.title}</h4>
                    </div>
                    <p className="text-xs text-slate-400">Instructor: {course.instructor.name} • Price: ৳{course.price}</p>
                    <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-mono">
                      <ShieldCheck className="w-3.5 h-3.5" /> DRM Transcoding Complete & HLS Signed Tokens Active
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-950 text-emerald-400 text-xs font-mono font-bold border border-emerald-800">
                    Approved & Published
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
