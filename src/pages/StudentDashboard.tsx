import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Play, Sparkles, Award, FileText, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal';
import { RoleJourney } from '../components/RoleJourney';

export const StudentDashboard: React.FC = () => {
  const { user, courses, setCurrentPage, setSelectedCourse, setSelectedLessonId, submissions } = useApp();
  const [selectedCertCourse, setSelectedCertCourse] = useState<any>(null);

  const enrolledCourses = courses.filter((c) => user.enrolledCourseIds.includes(c.id));
  const mySubmissions = submissions.filter((s) => s.studentId === user.id);

  const handleLaunchLearning = (course: any) => {
    setSelectedCourse(course);
    if (course.milestones?.[0]?.modules?.[0]?.lessons?.[0]) {
      setSelectedLessonId(course.milestones[0].modules[0].lessons[0].id);
    }
    setCurrentPage('learning-page');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-left">
      <RoleJourney role="student" />
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="flex items-center space-x-6">
          <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-2xl object-cover ring-4 ring-indigo-500/30 shadow-lg" />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono text-[10px] uppercase font-bold border border-indigo-500/30">
                Student Portal
              </span>
              <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/80">
                <ShieldCheck className="w-3 h-3" /> Secure Playback Token Active
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Welcome back, {user.name}!</h1>
            <p className="text-xs text-slate-400 font-mono">IP: {user.ipAddress} | Active Device: 1/2</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full md:w-auto">
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 text-center">
            <span className="text-2xl font-black text-indigo-400 font-mono">{enrolledCourses.length}</span>
            <span className="block text-[11px] text-slate-400 mt-1 uppercase">Enrolled</span>
          </div>
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 text-center">
            <span className="text-2xl font-black text-purple-400 font-mono">{user.completedLessonIds.length}</span>
            <span className="block text-[11px] text-slate-400 mt-1 uppercase">Lessons Done</span>
          </div>
          <div className="col-span-2 sm:col-span-1 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 text-center">
            <span className="text-2xl font-black text-amber-400 font-mono">1</span>
            <span className="block text-[11px] text-slate-400 mt-1 uppercase">Certificates</span>
          </div>
        </div>
      </div>

      {/* Enrolled Courses & Quick Launch */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" /> My Learning Hub & Milestone Journeys
        </h2>

        {enrolledCourses.length === 0 ? (
          <div className="text-center py-20 bg-slate-900 border border-slate-800 rounded-3xl space-y-4">
            <p className="text-slate-400 text-sm">You haven&apos;t enrolled in any courses yet.</p>
            <button
              onClick={() => setCurrentPage('courses-bootcamp')}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold"
            >
              Explore Bootcamps
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enrolledCourses.map((course) => {
              const totalLessons = course.milestones.reduce((acc, m) => acc + m.modules.reduce((a, mo) => a + mo.lessons.length, 0), 0) || 10;
              const completedCount = user.completedLessonIds.length;
              const progressPercentage = Math.min(100, Math.round((completedCount / totalLessons) * 100));

              return (
                <div key={course.id} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between group">
                  <div className="relative aspect-video bg-slate-950 overflow-hidden">
                    <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 px-3 py-1 bg-slate-950/80 backdrop-blur-md rounded-full border border-indigo-500/50 text-[10px] font-semibold text-indigo-300">
                      {course.mode === 'bootcamp' ? 'Bootcamp Active' : 'Marketplace Active'}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <h3 className="text-base font-bold text-white line-clamp-2">{course.title}</h3>
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span>Progress</span>
                          <span className="font-mono font-bold text-indigo-400">{progressPercentage}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500" style={{ width: `${progressPercentage}%` }} />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleLaunchLearning(course)}
                        className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 transition-all"
                      >
                        <Play className="w-4 h-4 fill-white" /> Continue Learning
                      </button>
                      <button
                        onClick={() => setSelectedCertCourse(course)}
                        className="p-3 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-2xl border border-slate-700 transition-colors"
                        title="View Verified Certificate"
                      >
                        <Award className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Assignment Status and Pending Submissions */}
      <div className="space-y-6 pt-6 border-t border-slate-800">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-purple-400" /> My Written Assignments & Teacher Feedback
        </h2>

        {mySubmissions.length === 0 ? (
          <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl text-center text-slate-400 text-xs">
            No written assignments submitted yet. Complete video modules to unlock assignment submissions.
          </div>
        ) : (
          <div className="space-y-4">
            {mySubmissions.map((sub) => (
              <div key={sub.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase font-mono border ${
                      sub.status === 'graded' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : sub.status === 'resubmit' ? 'bg-rose-500/20 text-rose-400 border-rose-500/30' : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                    }`}>
                      {sub.status}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Submitted on {new Date(sub.submittedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white">Module Final Written Assessment Submission</h4>
                  <p className="text-xs text-slate-400 line-clamp-1">{sub.textAnswer}</p>
                </div>

                <div className="w-full sm:w-auto flex items-center gap-6 justify-between sm:justify-end">
                  {sub.status === 'graded' ? (
                    <div className="text-right">
                      <span className="text-xl font-bold text-emerald-400 font-mono">{sub.score} / 100</span>
                      <span className="block text-[10px] text-slate-500">Rubric Passed</span>
                    </div>
                  ) : (
                    <span className="text-xs text-amber-400 font-mono italic">Awaiting Teacher Review</span>
                  )}
                  <button
                    onClick={() => alert(`Teacher Feedback:\n\nScore: ${sub.score}/100\n\nComment: ${sub.teacherFeedback || 'No feedback yet.'}`)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1"
                  >
                    View Rubric Score <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <CertificateModal
        course={selectedCertCourse || courses[0]}
        isOpen={!!selectedCertCourse}
        onClose={() => setSelectedCertCourse(null)}
      />

    </div>
  );
};
