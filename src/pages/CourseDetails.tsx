import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Check, Star, ShieldCheck, Play, Users, BookOpen, Clock, FileText, ArrowLeft, Lock, Unlock, Award } from 'lucide-react';
import { PaymentModal } from '../components/PaymentModal';

export const CourseDetails: React.FC = () => {
  const { selectedCourse, setCurrentPage, user, lang, setSelectedLessonId } = useApp();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'syllabus' | 'instructor' | 'reviews' | 'faqs'>('syllabus');

  if (!selectedCourse) {
    return (
      <div className="text-center py-20 text-slate-400">
        <p>No course selected.</p>
        <button onClick={() => setCurrentPage('courses-bootcamp')} className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-xl">Back to Catalog</button>
      </div>
    );
  }

  const isEnrolled = user.enrolledCourseIds.includes(selectedCourse.id);
  const freePreviewModuleCount = selectedCourse.freePreviewModuleCount ?? 0;
  const hasFreePreview = !isEnrolled && freePreviewModuleCount > 0;

  const handleStartLearning = () => {
    if (selectedCourse.milestones?.[0]?.modules?.[0]?.lessons?.[0]) {
      setSelectedLessonId(selectedCourse.milestones[0].modules[0].lessons[0].id);
    }
    setCurrentPage('learning-page');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 text-left">
      
      {/* Navigation Back */}
      <div>
        <button
          onClick={() => setCurrentPage(selectedCourse.mode === 'bootcamp' ? 'courses-bootcamp' : 'courses-market')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to {selectedCourse.mode === 'bootcamp' ? 'Bootcamps' : 'Marketplace'}
        </button>
      </div>

      {/* Top Hero Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        
        {/* Left Column: Title, Outcomes, Tabs */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-semibold">
                {selectedCourse.category}
              </span>
              <span className="px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full text-xs font-semibold">
                {selectedCourse.level} Level
              </span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> DRM Secure
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              {lang === 'en' ? selectedCourse.title : selectedCourse.banglaTitle}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Master the full pipeline with hands-on practice projects, video-wise MCQ verification gates, and rubric-graded assignments.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400 pt-2 font-medium">
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="font-bold text-white">{selectedCourse.rating}</span>
                <span>({selectedCourse.reviewCount} ratings)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-indigo-400" />
                <span>{selectedCourse.enrolledCount} Enrolled Students</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Lifetime Access + Updates</span>
              </div>
            </div>
          </div>

          {/* What you will learn */}
          <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-4">
            <h3 className="text-lg font-bold text-white">{lang === 'en' ? 'What You Will Master' : 'যা যা শিখবেন'}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs text-slate-300">
              {selectedCourse.outcomes.map((outcome, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div className="p-1 rounded-md bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white">{lang === 'en' ? 'Prerequisites & Requirements' : 'পূর্বশর্তসমূহ'}</h3>
            <ul className="list-disc list-inside space-y-2 text-xs text-slate-400 pl-2">
              {selectedCourse.requirements.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
          </div>

          {/* Tabs: Syllabus, Instructor, Reviews */}
          <div className="space-y-6 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveTab('syllabus')}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-colors whitespace-nowrap ${
                  activeTab === 'syllabus' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : 'text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" /> Milestone & Syllabus
                </div>
              </button>
              <button
                onClick={() => setActiveTab('instructor')}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-colors whitespace-nowrap ${
                  activeTab === 'instructor' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : 'text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4" /> Instructor Bio
                </div>
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-colors whitespace-nowrap ${
                  activeTab === 'reviews' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : 'text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4" /> Student Reviews
                </div>
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'syllabus' && (
              <div className="space-y-6">
                {selectedCourse.milestones.length === 0 ? (
                  <p className="text-slate-500 text-xs italic">Syllabus is being updated for this premium course.</p>
                ) : (
                  selectedCourse.milestones.map((milestone) => (
                    <div key={milestone.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-mono font-bold text-indigo-400">Milestone {milestone.order}</span>
                          <h4 className="text-base font-bold text-white mt-1">{milestone.title}</h4>
                        </div>
                        {milestone.isLocked ? (
                          <div className="flex items-center gap-1 text-slate-500 text-xs">
                            <Lock className="w-4 h-4 text-rose-500" /> Locked
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-emerald-400 text-xs font-semibold">
                            <Unlock className="w-4 h-4" /> Unlocked
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">{milestone.description}</p>

                      <div className="space-y-3 pt-4 border-t border-slate-800/80">
                        {milestone.modules.map((mod, moduleIndex) => {
                          const moduleIsFreePreview = !isEnrolled && moduleIndex < freePreviewModuleCount && milestone.order === 1;
                          const moduleRequiresPayment = !isEnrolled && !moduleIsFreePreview;
                          return (
                          <div key={mod.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800/60 space-y-3">
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
                              <span>{mod.title}</span>
                              <div className="flex items-center gap-2">
                                {moduleIsFreePreview && <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Free Preview</span>}
                                {moduleRequiresPayment && <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30">Payment Required</span>}
                                <span className="text-slate-500">{mod.lessons.length} video lectures</span>
                              </div>
                            </div>

                            <div className="space-y-2 pl-3 border-l-2 border-slate-800">
                              {mod.lessons.map((lesson) => (
                                <div key={lesson.id} className="flex items-center justify-between text-xs text-slate-400 py-1">
                                  <div className="flex items-center gap-2">
                                    <Play className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                                    <span>{lesson.title}</span>
                                  </div>
                                  <span className="font-mono text-[11px] text-slate-500">{lesson.duration}</span>
                                </div>
                              ))}
                              {mod.writtenQuestion && (
                                <div className="flex items-center gap-2 text-xs text-amber-400 pt-1 font-semibold">
                                  <FileText className="w-3.5 h-3.5" />
                                  <span>Module Final Written Assignment: {mod.writtenQuestion.title}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Certificate Rule</h4>
                      <p className="text-xs text-slate-400">{selectedCourse.certificateRule}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'instructor' && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
                <img
                  src={selectedCourse.instructor.avatar}
                  alt={selectedCourse.instructor.name}
                  className="w-24 h-24 rounded-2xl object-cover ring-4 ring-indigo-500/30 shrink-0"
                />
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-white">{selectedCourse.instructor.name}</h3>
                  <p className="text-xs font-semibold text-indigo-400">{selectedCourse.instructor.title}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{selectedCourse.instructor.bio}</p>
                  <div className="flex items-center gap-6 pt-2 text-xs text-slate-400 font-mono">
                    <div>★ {selectedCourse.instructor.rating} Rating</div>
                    <div>👥 {selectedCourse.instructor.studentsCount.toLocaleString()} Students</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {selectedCourse.reviews?.length === 0 ? (
                  <p className="text-slate-500 text-xs italic">No reviews yet for this course.</p>
                ) : (
                  selectedCourse.reviews?.map((rev) => (
                    <div key={rev.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-200">{rev.studentName}</span>
                        <span className="text-xs text-slate-500">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                      <p className="text-xs text-slate-300 pt-1 leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}

          </div>

        </div>

        {/* Right Column: Pricing & Enrollment Card */}
        <div className="lg:col-span-1 sticky top-24 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          
          <div className="relative aspect-video overflow-hidden bg-slate-950 flex items-center justify-center group cursor-pointer">
            <img src={selectedCourse.thumbnail} alt={selectedCourse.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-slate-950/60 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-indigo-600/90 hover:bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 transition-transform group-hover:scale-110">
                <Play className="w-6 h-6 fill-white ml-0.5" />
              </div>
            </div>
            <div className="absolute bottom-2 left-2 right-2 bg-slate-950/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-[10px] text-slate-300 text-center font-mono flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Encrypted Preview Stream Active
            </div>
          </div>

          <div className="p-6 space-y-6">
            
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-emerald-400 font-mono">৳{selectedCourse.price}</span>
                <span className="text-sm text-slate-500 line-through">৳{selectedCourse.originalPrice}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">30-Day Money Back Guarantee • Instant Access</p>
              {selectedCourse.freePreviewNote && (
                <p className="text-xs text-emerald-300 mt-2 bg-emerald-950/40 border border-emerald-800/60 rounded-xl px-3 py-2">{selectedCourse.freePreviewNote}</p>
              )}
            </div>

            {isEnrolled ? (
              <button
                onClick={handleStartLearning}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-bold shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all"
              >
                <Play className="w-5 h-5 fill-white" />
                <span>Resume Learning Journey &rarr;</span>
              </button>
            ) : (
              <div className="space-y-3">
                {hasFreePreview && (
                  <button
                    onClick={handleStartLearning}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all"
                  >
                    <Unlock className="w-4 h-4" />
                    <span>Start Free Module Preview</span>
                  </button>
                )}
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <Lock className="w-4 h-4" />
                  <span>Pay & Unlock Full Course</span>
                </button>
              </div>
            )}

            <div className="space-y-3 pt-4 border-t border-slate-800 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Comprehensive sequential modules</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Automated MCQ Exams per video</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Module written tasks with teacher rubric</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Floating Watermark & DRM Piracy Defense</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-2 font-mono">
              <div className="flex items-center justify-between text-slate-300">
                <span>ACCEPTED GATEWAYS</span>
                <span className="text-emerald-400">Verified</span>
              </div>
              <p>bKash • Nagad • Rocket • SSLCommerz • Visa / Mastercard</p>
            </div>

          </div>

        </div>

      </div>

      <PaymentModal
        course={selectedCourse}
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
      />

    </div>
  );
};
