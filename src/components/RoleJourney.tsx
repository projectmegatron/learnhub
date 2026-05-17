import React from 'react';
import { UserRole } from '../types';
import { Bot, CheckCircle2, ClipboardCheck, CreditCard, FileText, GraduationCap, Lock, ShieldAlert, UploadCloud, Video } from 'lucide-react';

interface StepItem {
  title: string;
  detail: string;
  icon: React.ReactNode;
  status: 'ready' | 'active' | 'next';
}

const journeySteps: Record<UserRole, StepItem[]> = {
  student: [
    { title: 'কোর্স খুঁজুন', detail: 'Law Education আগে, পরে School Textbook ও অন্যান্য category।', icon: <GraduationCap className="w-4 h-4" />, status: 'ready' },
    { title: 'ফ্রি মডিউল দেখুন', detail: 'Course creator যতটুকু free রাখবে, payment ছাড়াই access।', icon: <Video className="w-4 h-4" />, status: 'active' },
    { title: 'MCQ pass করুন', detail: 'প্রত্যেক ভিডিও শেষে quiz gate, explanation ও progress tracking।', icon: <ClipboardCheck className="w-4 h-4" />, status: 'next' },
    { title: 'Payment দিয়ে unlock', detail: 'ফ্রি preview শেষে paid module, written submission ও certificate unlock।', icon: <CreditCard className="w-4 h-4" />, status: 'next' },
    { title: 'Written answer submit', detail: 'Text/file/link upload করে teacher rubric marking পাবেন।', icon: <FileText className="w-4 h-4" />, status: 'next' },
  ],
  teacher: [
    { title: 'Course outline তৈরি', detail: 'Milestone → module → lesson → MCQ → written question structure।', icon: <GraduationCap className="w-4 h-4" />, status: 'ready' },
    { title: 'Video record/edit', detail: 'Screen/camera recording, trim checklist, subtitle prompt ও publish flow।', icon: <Video className="w-4 h-4" />, status: 'active' },
    { title: 'PDF থেকে content', detail: 'Uploaded PDF/text থেকে script, MCQ, written question ও rubric draft।', icon: <UploadCloud className="w-4 h-4" />, status: 'next' },
    { title: 'Submission marking', detail: 'Teacher feedback, score, resubmit decision এবং student notification।', icon: <CheckCircle2 className="w-4 h-4" />, status: 'next' },
    { title: 'AI agent assist', detail: 'Script writer, quiz builder, prompt coach, copyright-safe rewrite।', icon: <Bot className="w-4 h-4" />, status: 'next' },
  ],
  admin: [
    { title: 'RBAC & users', detail: 'Student/Teacher/Admin permission gate, suspended account control।', icon: <Lock className="w-4 h-4" />, status: 'ready' },
    { title: 'Course approval', detail: 'Quality checklist, free preview policy, pricing ও category review।', icon: <CheckCircle2 className="w-4 h-4" />, status: 'active' },
    { title: 'Payment verification', detail: 'Manual bKash/Nagad first, পরে gateway integration।', icon: <CreditCard className="w-4 h-4" />, status: 'next' },
    { title: 'Fraud/copyright alert', detail: 'Device anomaly, shared account, leaked video, copied PDF/content warning।', icon: <ShieldAlert className="w-4 h-4" />, status: 'next' },
    { title: 'AI recommendations', detail: 'Pending marking, weak course, high refund risk, content gap alerts।', icon: <Bot className="w-4 h-4" />, status: 'next' },
  ],
};

const statusClass: Record<StepItem['status'], string> = {
  ready: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  active: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  next: 'bg-slate-800 text-slate-300 border-slate-700',
};

export const RoleJourney: React.FC<{ role: UserRole }> = ({ role }) => {
  const steps = journeySteps[role];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-mono text-indigo-400 font-bold uppercase">{role} journey map</span>
          <h2 className="text-xl font-black text-white mt-1">
            {role === 'student' ? 'Student শেখার পথ' : role === 'teacher' ? 'Teacher course creation path' : 'Admin control & safety path'}
          </h2>
        </div>
        <span className="text-[11px] text-slate-400 bg-slate-950 border border-slate-800 rounded-full px-3 py-1 font-mono">RBAC Protected</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        {steps.map((step, index) => (
          <div key={step.title} className={`rounded-2xl border p-4 space-y-3 ${statusClass[step.status]}`}>
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-xl bg-slate-950/60 flex items-center justify-center">{step.icon}</div>
              <span className="text-[10px] font-mono">STEP {index + 1}</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">{step.title}</h3>
              <p className="text-[11px] leading-relaxed mt-1 opacity-90">{step.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
