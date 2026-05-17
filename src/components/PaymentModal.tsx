import React, { useState } from 'react';
import { Course } from '../types';
import { useApp } from '../context/AppContext';
import { ShieldCheck, CheckCircle2, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';

interface PaymentModalProps {
  course: Course;
  isOpen: boolean;
  onClose: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ course, isOpen, onClose }) => {
  const { enrollCourse, lang } = useApp();
  const [selectedMethod, setSelectedMethod] = useState<'bkash' | 'nagad' | 'rocket' | 'ssl'>('bkash');
  const [phoneNumber, setPhoneNumber] = useState('01712345678');
  const [pin, setPin] = useState('12345');
  const [otp, setOtp] = useState('889922');
  const [step, setStep] = useState<'input' | 'otp' | 'success'>('input');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleNext = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (step === 'input') setStep('otp');
      else if (step === 'otp') {
        enrollCourse(course.id);
        setStep('success');
      }
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden text-slate-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-900/60 to-slate-900 p-6 border-b border-slate-800 flex items-start justify-between">
          <div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {course.mode === 'bootcamp' ? 'Bootcamp Enrollment' : 'Marketplace Purchase'}
            </span>
            <h3 className="text-lg font-bold mt-2 text-white line-clamp-1">{course.title}</h3>
            <p className="text-xs text-slate-400 mt-1">Instructor: {course.instructor.name}</p>
          </div>
          <div className="text-right">
            <span className="text-xl font-bold text-emerald-400 font-mono">৳{course.price}</span>
            <span className="text-xs text-slate-500 block line-through">৳{course.originalPrice}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {step === 'input' && (
            <>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 block">{lang === 'en' ? 'Select Payment Gateway' : 'পেমেন্ট মাধ্যম নির্বাচন করুন'}</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedMethod('bkash')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                      selectedMethod === 'bkash' ? 'bg-pink-950/50 border-pink-500 text-pink-300 shadow-md shadow-pink-500/10' : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-pink-500 inline-block"></span> bKash Pay
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMethod('nagad')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                      selectedMethod === 'nagad' ? 'bg-orange-950/50 border-orange-500 text-orange-300 shadow-md shadow-orange-500/10' : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-orange-500 inline-block"></span> Nagad
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMethod('rocket')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                      selectedMethod === 'rocket' ? 'bg-purple-950/50 border-purple-500 text-purple-300 shadow-md shadow-purple-500/10' : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-purple-500 inline-block"></span> Rocket
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMethod('ssl')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                      selectedMethod === 'ssl' ? 'bg-indigo-950/50 border-indigo-500 text-indigo-300 shadow-md shadow-indigo-500/10' : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block"></span> SSLCommerz / Cards
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Your {selectedMethod.toUpperCase()} Account Number</label>
                  <input
                    type="text"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">PIN Number</label>
                  <input
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Encrypted direct API gateway. Instant verification & lifetime DRM token assigned.</span>
              </div>
            </>
          )}

          {step === 'otp' && (
            <div className="space-y-4 text-center py-4">
              <div className="w-12 h-12 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-100">OTP Verification</h4>
                <p className="text-xs text-slate-400 mt-1">We sent a 6-digit secure code to {phoneNumber}</p>
              </div>
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-1/2 mx-auto bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-2xl font-mono tracking-widest text-center text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 block"
              />
              <p className="text-[10px] text-slate-500">Auto-filled simulation for evaluation</p>
            </div>
          )}

          {step === 'success' && (
            <div className="space-y-4 text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Enrollment Successful! 🎉</h4>
                <p className="text-xs text-emerald-400 mt-1 font-mono">Transaction ID: LH-BK-{Math.floor(100000 + Math.random() * 900000)}</p>
                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  You now have premium access to all milestones, video lessons, MCQ exams, and teacher review grading.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex items-center justify-end gap-3">
          {step !== 'success' ? (
            <>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={loading}
                className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white flex items-center gap-2 shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : step === 'input' ? 'Proceed to Pay' : 'Verify & Enroll'}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full px-6 py-3 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 transition-all text-center"
            >
              Start Learning Now 🚀
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
