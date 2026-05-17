import React from 'react';
import { useApp } from '../context/AppContext';
import { GraduationCap, ShieldCheck, Heart, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { lang, setCurrentPage } = useApp();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
              {lang === 'en' ? 'LearnHub Academy' : 'লার্নহাব একাডেমি'}
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {lang === 'en'
              ? 'Law-first LMS + Secure Video Platform with free module preview, milestone learning, MCQ gates, written submissions and teacher marking.'
              : 'প্রোগ্রামিং হিরোর মতো মাইলস্টোন লার্নিং জার্নি এবং উডেমির মতো কোর্স মার্কেটপ্লেস ও নিজস্ব স্টুডিও সমৃদ্ধ কমপ্লিট সিকিউর এলএমএস প্ল্যাটফর্ম।'}
          </p>
          <div className="flex items-center space-x-2 text-xs text-emerald-400 bg-emerald-950/40 px-3 py-1.5 rounded-lg border border-emerald-800/50">
            <ShieldCheck className="w-4 h-4" />
            <span>HLS Encrypted Stream & DRM Active</span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-slate-200 mb-4">{lang === 'en' ? 'Explore Hub' : 'এক্সপ্লোর করুন'}</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => setCurrentPage('courses-bootcamp')} className="hover:text-indigo-400 transition-colors">
                {lang === 'en' ? 'Bootcamp Courses' : 'বুটক্যাম্প কোর্সসমূহ'}
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('courses-market')} className="hover:text-purple-400 transition-colors">
                {lang === 'en' ? 'Marketplace Courses' : 'মার্কেটপ্লেস কোর্সসমূহ'}
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('teacher-studio')} className="hover:text-pink-400 transition-colors">
                {lang === 'en' ? 'Teacher Recording Studio' : 'শিক্ষক স্টুডিও'}
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('security-logs')} className="hover:text-emerald-400 transition-colors">
                {lang === 'en' ? 'Piracy & DRM Audit' : 'পাইরেসি ও ডিআরএম অডিট'}
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-slate-200 mb-4">{lang === 'en' ? 'Accepted Payments' : 'পেমেন্ট মাধ্যম'}</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <span className="bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800 text-slate-300 font-mono text-center flex items-center justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-pink-500 inline-block"></span> bKash
            </span>
            <span className="bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800 text-slate-300 font-mono text-center flex items-center justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-orange-500 inline-block"></span> Nagad
            </span>
            <span className="bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800 text-slate-300 font-mono text-center flex items-center justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-purple-500 inline-block"></span> Rocket
            </span>
            <span className="bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800 text-slate-300 font-mono text-center flex items-center justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span> SSLCommerz
            </span>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">Secured with 256-bit SSL encryption & OTP verification.</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-slate-200 mb-4">{lang === 'en' ? 'Inspiration & Docs' : 'অনুপ্রেরণা ও সোর্স'}</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li className="flex items-center gap-1.5 hover:text-slate-200 transition-colors">
              <ExternalLink className="w-3.5 h-3.5 text-indigo-400" />
              <a href="https://web.programming-hero.com/home" target="_blank" rel="noreferrer">Programming Hero Structure</a>
            </li>
            <li className="flex items-center gap-1.5 hover:text-slate-200 transition-colors">
              <ExternalLink className="w-3.5 h-3.5 text-purple-400" />
              <a href="https://www.udemy.com/" target="_blank" rel="noreferrer">Udemy Marketplace Architecture</a>
            </li>
            <li className="flex items-center gap-1.5 hover:text-slate-200 transition-colors">
              <ExternalLink className="w-3.5 h-3.5 text-rose-400" />
              <a href="https://www.mux.com/" target="_blank" rel="noreferrer">Mux Signed URLs & DRM Specs</a>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>&copy; 2026 LearnHub Academy. Built for secure online education in Bangladesh & Global.</p>
        <p className="flex items-center gap-1 mt-2 sm:mt-0">
          Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 inline fill-rose-500" /> for Next-Gen Learners.
        </p>
      </div>
    </footer>
  );
};
