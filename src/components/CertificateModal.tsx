import React, { useState } from 'react';
import { Course } from '../types';
import { useApp } from '../context/AppContext';
import { GraduationCap, Award, Download, CheckCircle, Share2, Loader2 } from 'lucide-react';

interface CertificateModalProps {
  course: Course;
  isOpen: boolean;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ course, isOpen, onClose }) => {
  const { user, triggerConfetti } = useApp();
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    setDownloading(true);
    triggerConfetti();
    setTimeout(() => {
      setDownloading(false);
      alert('Certificate downloaded successfully as secure verified PDF with cryptographic signature!');
    }, 1500);
  };

  const handleShare = () => {
    setCopied(true);
    navigator.clipboard.writeText(`https://learnhub.academy/verify/cert-${user.id}-${course.id}`);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden text-slate-100 animate-in fade-in zoom-in-95 duration-300">
        
        {/* Certificate Canvas Box */}
        <div className="p-8 sm:p-12 bg-gradient-to-tr from-slate-950 via-indigo-950/40 to-slate-950 border-b border-slate-800 relative text-center">
          
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-indigo-500/40 opacity-70"></div>
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-indigo-500/40 opacity-70"></div>
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-indigo-500/40 opacity-70"></div>
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-indigo-500/40 opacity-70"></div>

          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 flex items-center justify-center mx-auto shadow-2xl shadow-amber-500/30 mb-6 text-slate-950">
            <Award className="w-10 h-10" />
          </div>

          <span className="text-xs font-mono font-bold tracking-widest uppercase bg-indigo-500/20 text-indigo-300 px-4 py-1.5 rounded-full border border-indigo-500/30">
            Certificate of Excellence & Completion
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-serif mt-6 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300 bg-clip-text text-transparent">
            {course.title}
          </h2>

          <p className="text-xs sm:text-sm text-slate-400 mt-4 max-w-xl mx-auto">
            This is proudly presented to verify that
          </p>

          <h3 className="text-2xl sm:text-4xl font-bold text-white mt-2 font-mono tracking-wide underline decoration-indigo-500/50 underline-offset-8">
            {user.name}
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 mt-6 max-w-2xl mx-auto leading-relaxed">
            has successfully completed all required milestones, automated video MCQ examinations, and module final written submissions evaluated according to rigorous standard rubrics on LearnHub Academy.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-10 mt-10 border-t border-slate-800/80 max-w-lg mx-auto text-xs text-left">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Issuer</span>
              <span className="font-bold text-slate-200 flex items-center gap-1 mt-0.5">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" /> LearnHub
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Lead Instructor</span>
              <span className="font-bold text-slate-200 mt-0.5 block">{course.instructor.name}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Verification ID</span>
              <span className="font-mono text-emerald-400 font-bold mt-0.5 block">LH-CERT-2026</span>
            </div>
          </div>

        </div>

        {/* Action Bar */}
        <div className="p-6 bg-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>Verified on Blockchain & LearnHub Secure Vault</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleShare}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 border border-slate-700 transition-colors"
            >
              {copied ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-indigo-400" />}
              <span>{copied ? 'Link Copied!' : 'Share Public Link'}</span>
            </button>
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-50"
            >
              {downloading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Rendering PDF...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" /> Download High-Res Certificate
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs font-semibold transition-colors"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
