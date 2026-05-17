import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Lock, Unlock, CheckCircle2, Play, AlertTriangle, ShieldCheck, FastForward, Bookmark, FileText, Send, HelpCircle, ArrowLeft, Award, Sparkles, Code2, RefreshCw } from 'lucide-react';
import { mockQuizzes } from '../data/mockData';

export const LearningPage: React.FC = () => {
  const {
    selectedCourse,
    selectedLessonId,
    setSelectedLessonId,
    user,
    completeLesson,
    submitWrittenAnswer,
    addSecurityLog,
    setCurrentPage,
    lang,
    triggerConfetti
  } = useApp();

  const [activeTab, setActiveTab] = useState<'video' | 'notes' | 'written'>('video');
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showSubtitles, setShowSubtitles] = useState(false);
  const [watermarkPos, setWatermarkPos] = useState({ top: '10%', left: '10%' });
  const [tokenTimeLeft, setTokenTimeLeft] = useState(3599);
  const [notes, setNotes] = useState<{ id: string; time: string; text: string }[]>([]);
  const [newNoteText, setNewNoteText] = useState('');
  const [bookmarks, setBookmarks] = useState<{ id: string; time: string; label: string }[]>([
    { id: 'b1', time: '03:15', label: 'Important Hook Explanation' },
    { id: 'b2', time: '11:40', label: 'State management chart' }
  ]);
  const [newBookmarkLabel, setNewBookmarkLabel] = useState('');
  const [showBookmarkInput, setShowBookmarkInput] = useState(false);

  // Quiz Modal State
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<any>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: string]: string | string[] }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Written Question Submission State
  const [writtenAnswerText, setWrittenAnswerText] = useState('');
  const [githubLink, setGithubLink] = useState('');
  const [liveLink, setLiveLink] = useState('');
  const [currentWrittenQuestion, setCurrentWrittenQuestion] = useState<any>(null);

  // Security Simulation Alert
  const [securityAlert, setSecurityAlert] = useState<string | null>(null);

  if (!selectedCourse) {
    return (
      <div className="text-center py-20 text-slate-400">
        <p>No course selected for learning.</p>
        <button onClick={() => setCurrentPage('courses-bootcamp')} className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold">Back to Hub</button>
      </div>
    );
  }

  const isEnrolled = user.enrolledCourseIds.includes(selectedCourse.id);
  const freePreviewModuleCount = selectedCourse.freePreviewModuleCount ?? 0;

  const canAccessModule = (milestoneOrder: number, moduleIndex: number) => {
    return isEnrolled || (milestoneOrder === 1 && moduleIndex < freePreviewModuleCount);
  };

  // Find currently selected lesson & its parent module
  let currentLesson: any = null;
  let parentModule: any = null;
  let parentMilestoneOrder = 1;
  let parentModuleIndex = 0;

  selectedCourse.milestones.forEach((ms) => {
    ms.modules.forEach((mod, moduleIndex) => {
      mod.lessons.forEach((les) => {
        if (les.id === selectedLessonId) {
          currentLesson = les;
          parentModule = mod;
          parentMilestoneOrder = ms.order;
          parentModuleIndex = moduleIndex;
        }
      });
    });
  });

  // Default to first lesson if not found
  if (!currentLesson && selectedCourse.milestones?.[0]?.modules?.[0]?.lessons?.[0]) {
    currentLesson = selectedCourse.milestones[0].modules[0].lessons[0];
    parentModule = selectedCourse.milestones[0].modules[0];
    parentMilestoneOrder = selectedCourse.milestones[0].order;
    parentModuleIndex = 0;
  }

  const currentModuleAccessible = canAccessModule(parentMilestoneOrder, parentModuleIndex);

  // Move watermark every 7 seconds to prevent static cropping
  useEffect(() => {
    const interval = setInterval(() => {
      const randomTop = Math.floor(Math.random() * 80) + 10;
      const randomLeft = Math.floor(Math.random() * 70) + 10;
      setWatermarkPos({ top: `${randomTop}%`, left: `${randomLeft}%` });
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Signed Token Expiration timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTokenTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Prevent right click inside player
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setSecurityAlert('Right-click is strictly disabled for DRM copyright protection.');
    addSecurityLog({
      studentName: user.name,
      studentEmail: user.email,
      courseTitle: selectedCourse.title,
      lessonTitle: currentLesson ? currentLesson.title : 'General Playback',
      event: 'RIGHT_CLICK_BLOCKED',
      ipAddress: user.ipAddress,
      device: user.deviceInfo,
      severity: 'warning'
    });
    setTimeout(() => setSecurityAlert(null), 4000);
  };

  const handleLessonComplete = () => {
    if (currentLesson) {
      completeLesson(currentLesson.id);
      // Trigger Quiz if exists
      if (currentLesson.quizId && (mockQuizzes as any)[currentLesson.quizId]) {
        setCurrentQuiz((mockQuizzes as any)[currentLesson.quizId]);
        setShowQuizModal(true);
        setSelectedAnswers({});
        setQuizSubmitted(false);
        setQuizScore(0);
      }
    }
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    setNotes((prev) => [
      { id: `note-${Date.now()}`, time: '04:20', text: newNoteText },
      ...prev
    ]);
    setNewNoteText('');
  };

  const handleAddBookmark = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookmarkLabel.trim()) return;
    setBookmarks((prev) => [
      ...prev,
      { id: `b-${Date.now()}`, time: '04:20', label: newBookmarkLabel }
    ]);
    setNewBookmarkLabel('');
    setShowBookmarkInput(false);
  };

  // Quiz submission logic
  const handleQuizSubmit = () => {
    if (!currentQuiz) return;
    let correctCount = 0;
    currentQuiz.questions.forEach((q: any) => {
      const ans = selectedAnswers[q.id];
      if (q.type === 'single' || q.type === 'true_false' || q.type === 'code') {
        const correctOpt = q.options.find((o: any) => o.isCorrect);
        if (correctOpt && ans === correctOpt.id) correctCount += 1;
      } else if (q.type === 'multiple') {
        const correctOpts = q.options.filter((o: any) => o.isCorrect).map((o: any) => o.id);
        const userOpts = Array.isArray(ans) ? ans : [];
        const isMatch = correctOpts.length === userOpts.length && correctOpts.every((id: string) => userOpts.includes(id));
        if (isMatch) correctCount += 1;
      }
    });

    const pct = Math.round((correctCount / currentQuiz.questions.length) * 100);
    setQuizScore(pct);
    setQuizSubmitted(true);

    if (pct >= currentQuiz.minPassPercentage) {
      triggerConfetti();
      addSecurityLog({
        studentName: user.name,
        studentEmail: user.email,
        courseTitle: selectedCourse.title,
        lessonTitle: currentQuiz.title,
        event: 'DRM_VERIFIED',
        ipAddress: user.ipAddress,
        device: user.deviceInfo,
        severity: 'info'
      });
    }
  };

  const handleWrittenSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!writtenAnswerText.trim() && !githubLink.trim()) {
      alert('Please enter your written answer or provide a GitHub repository link.');
      return;
    }
    submitWrittenAnswer({
      studentId: user.id,
      courseId: selectedCourse.id,
      moduleId: parentModule ? parentModule.id : 'mod-1',
      writtenQuestionId: currentWrittenQuestion ? currentWrittenQuestion.id : 'wq-1',
      textAnswer: writtenAnswerText,
      githubUrl: githubLink,
      liveUrl: liveLink,
    });
    alert('Written assignment submitted successfully! Your instructor will review and grade using standard rubrics.');
    setWrittenAnswerText('');
    setGithubLink('');
    setLiveLink('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left space-y-8">
      
      {/* Top Bar Navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <button
            onClick={() => setCurrentPage('student-dashboard')}
            className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold mb-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-white line-clamp-1">{selectedCourse.title}</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs flex items-center gap-2 text-slate-300 shadow">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>HLS Stream Token Exp:</span>
            <span className="text-emerald-400 font-bold">{Math.floor(tokenTimeLeft / 60)}m {tokenTimeLeft % 60}s</span>
          </div>

          <button
            onClick={() => {
              if (currentLesson?.quizId && (mockQuizzes as any)[currentLesson.quizId]) {
                setCurrentQuiz((mockQuizzes as any)[currentLesson.quizId]);
                setShowQuizModal(true);
                setSelectedAnswers({});
                setQuizSubmitted(false);
                setQuizScore(0);
              } else {
                alert('No MCQ configured for this specific lesson.');
              }
            }}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs flex items-center gap-2.5 shadow-lg shadow-purple-500/25 transition-all"
          >
            <HelpCircle className="w-4 h-4" /> Take Video MCQ
          </button>
        </div>
      </div>

      {securityAlert && (
        <div className="bg-rose-950/80 border border-rose-500/50 p-4 rounded-2xl flex items-center gap-3 text-rose-200 text-xs animate-bounce shadow-xl">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
          <span>{securityAlert}</span>
        </div>
      )}

      {/* Main Layout: Left Video Player / Tabs, Right Sidebar Playlist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column (2 Cols wide) */}
        <div className="lg:col-span-2 space-y-6">
          
          {activeTab === 'video' && currentLesson && !currentModuleAccessible && (
            <div className="bg-slate-900 border border-rose-800/70 rounded-3xl p-10 text-center space-y-5 shadow-2xl">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-500/15 text-rose-300 border border-rose-500/30 flex items-center justify-center">
                <Lock className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-white">Payment Required to Continue</h2>
                <p className="text-sm text-slate-400 mt-2">ফ্রি প্রিভিউ মডিউল শেষ। বাকি আইন লেকচার, MCQ, লিখিত অ্যাসাইনমেন্ট ও শিক্ষক মার্কিং আনলক করতে পেমেন্ট করুন।</p>
              </div>
              <button
                onClick={() => setCurrentPage('course-details')}
                className="px-8 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-xs font-bold shadow-xl shadow-indigo-500/25"
              >
                View Payment Options
              </button>
            </div>
          )}

          {activeTab === 'video' && currentLesson && currentModuleAccessible && (
            <div className="space-y-4">
              
              {/* Secure Player Frame */}
              <div
                onContextMenu={handleContextMenu}
                className="relative aspect-video rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl group select-none"
              >
                <video
                  src={currentLesson.videoUrl}
                  controls
                  controlsList="nodownload noplaybackrate"
                  disablePictureInPicture
                  autoPlay
                  className="w-full h-full object-cover"
                />

                {/* Floating Dynamic Watermark */}
                <div
                  className="absolute pointer-events-none transition-all duration-1000 ease-in-out px-3 py-1 rounded bg-slate-950/40 backdrop-blur-sm border border-slate-700/50 text-[10px] text-slate-300 font-mono tracking-wider flex items-center gap-2 shadow-2xl z-20"
                  style={{ top: watermarkPos.top, left: watermarkPos.left }}
                >
                  <ShieldCheck className="w-3 h-3 text-indigo-400 shrink-0 animate-pulse" />
                  <span>{user.name} • {user.phone} • {user.ipAddress}</span>
                </div>

                {/* Simulated Subtitle Overlay */}
                {showSubtitles && (
                  <div className="absolute bottom-16 left-10 right-10 text-center pointer-events-none z-10">
                    <span className="bg-slate-950/80 text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-sans tracking-wide inline-block border border-slate-700 backdrop-blur-md shadow-2xl">
                      {lang === 'en'
                        ? 'Under the hood, React 19 batches asynchronous state updates automatically to prevent redundant re-renders across server components.'
                        : 'রিঅ্যাক্ট ১৯ সার্ভার কম্পোনেন্ট এবং অ্যাসিঙ্ক অ্যাকশন ব্যবহার করে স্বয়ংক্রিয়ভাবে স্টেট ব্যাচিং ও পারফরম্যান্স অপ্টিমাইজ করে।'}
                    </span>
                  </div>
                )}

                {/* Player Top Overlay Controls */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 pointer-events-auto bg-slate-950/70 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <Play className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400" />
                    <span>{currentLesson.title}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-emerald-400 font-mono bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">HLS AES-128</span>
                    <button
                      onClick={() => setShowSubtitles(!showSubtitles)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                        showSubtitles ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      CC
                    </button>
                    <select
                      value={playbackSpeed}
                      onChange={(e) => {
                        const spd = parseFloat(e.target.value);
                        setPlaybackSpeed(spd);
                        const videoEl = document.querySelector('video');
                        if (videoEl) videoEl.playbackRate = spd;
                      }}
                      className="bg-slate-800 text-slate-200 rounded-lg px-2 py-1 text-xs border border-slate-700 font-mono focus:outline-none"
                    >
                      <option value={0.75}>0.75x</option>
                      <option value={1}>1.0x</option>
                      <option value={1.25}>1.25x</option>
                      <option value={1.5}>1.5x</option>
                      <option value={2}>2.0x</option>
                    </select>
                  </div>
                </div>

                {/* Right Click warning banner */}
                <div className="absolute bottom-3 left-3 px-3 py-1 bg-slate-900/90 text-[10px] text-slate-400 font-mono rounded-lg border border-slate-800 z-10">
                  Screenshot / Screen Record Deterrent Active
                </div>
              </div>

              {/* Action Buttons under Player */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowBookmarkInput(!showBookmarkInput)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-2 border border-slate-700 transition-colors"
                  >
                    <Bookmark className="w-4 h-4 text-indigo-400" /> Bookmark Current Time
                  </button>
                  <button
                    onClick={() => setActiveTab('notes')}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-2 border border-slate-700 transition-colors"
                  >
                    <FileText className="w-4 h-4 text-purple-400" /> Student Notes ({notes.length})
                  </button>
                </div>

                <button
                  onClick={handleLessonComplete}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" /> Complete Lesson & Take Quiz
                </button>
              </div>

              {/* Bookmark Input Drawer */}
              {showBookmarkInput && (
                <form onSubmit={handleAddBookmark} className="bg-slate-900 p-4 rounded-2xl border border-indigo-500/30 flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="Enter bookmark description (e.g. Hooks explained)..."
                    value={newBookmarkLabel}
                    onChange={(e) => setNewBookmarkLabel(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-md shadow-indigo-500/20">
                    Save Bookmark
                  </button>
                </form>
              )}

              {/* Bookmarks Quick List */}
              {bookmarks.length > 0 && (
                <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 space-y-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase font-mono block">My Video Bookmarks</span>
                  <div className="flex flex-wrap gap-2">
                    {bookmarks.map((bm) => (
                      <span key={bm.id} className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-200 flex items-center gap-1.5 cursor-pointer hover:bg-slate-700 transition-colors">
                        <Bookmark className="w-3 h-3 text-indigo-400" />
                        <span className="font-mono text-indigo-300 font-bold">[{bm.time}]</span>
                        <span>{bm.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Lesson Summary & Resources */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
                <h3 className="text-lg font-bold text-white">Lesson Summary & Overview</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{currentLesson.summary}</p>
                {currentLesson.resources?.length > 0 && (
                  <div className="space-y-2 pt-4 border-t border-slate-800">
                    <h4 className="text-xs font-bold text-slate-200 uppercase font-mono">Downloadable Lecture Assets</h4>
                    <div className="flex flex-wrap gap-3">
                      {currentLesson.resources.map((res: any, idx: number) => (
                        <a key={idx} href={res.url} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-indigo-300 font-semibold flex items-center gap-1.5 border border-slate-700 transition-colors">
                          <FileText className="w-3.5 h-3.5" /> {res.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          )}

          {activeTab === 'notes' && (
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-400" /> My Synchronized Lecture Notes
                </h3>
                <button onClick={() => setActiveTab('video')} className="text-xs text-indigo-400 hover:underline">Back to Video Player</button>
              </div>

              <form onSubmit={handleAddNote} className="space-y-3">
                <textarea
                  rows={3}
                  placeholder="Type personal notes, key takeaways, code fragments... (Auto-stamps video timestamp)"
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button type="submit" className="px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-indigo-500/20 transition-all">
                  <Send className="w-3.5 h-3.5" /> Save Note
                </button>
              </form>

              <div className="space-y-3 pt-4 border-t border-slate-800">
                {notes.length === 0 ? (
                  <p className="text-slate-500 text-xs italic">No notes recorded for this lesson yet.</p>
                ) : (
                  notes.map((note) => (
                    <div key={note.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 space-y-1">
                      <span className="text-[10px] font-mono text-indigo-400 font-bold bg-indigo-950 px-2 py-0.5 rounded border border-indigo-800/60 inline-block">
                        Timestamp: {note.time}
                      </span>
                      <p className="text-xs text-slate-300 pt-1 leading-relaxed">{note.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'written' && (
            <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/50 px-3 py-1 rounded-full border border-amber-800/80">
                    Module Final Assessment
                  </span>
                  <h3 className="text-xl font-bold text-white mt-2">
                    {currentWrittenQuestion ? currentWrittenQuestion.title : 'Module Final Assignment: Responsive Accessible App'}
                  </h3>
                </div>
                <button onClick={() => setActiveTab('video')} className="text-xs text-indigo-400 hover:underline">Back to Video</button>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 text-xs text-slate-300 leading-relaxed">
                <p className="font-semibold text-white">Task Description & Deliverables:</p>
                <p>{currentWrittenQuestion ? currentWrittenQuestion.description : 'Construct a fully responsive semantic multi-step checkout form or application layout using HTML5, Tailwind CSS, and proper accessibility labels. Upload your live project URL and GitHub source repository link below.'}</p>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1 font-mono text-[11px]">
                  <p className="text-indigo-400 font-semibold">&gt; Grading Rubric Metrics:</p>
                  <p>• Code Quality & Formatting: 40 points</p>
                  <p>• Completeness & Functionality: 35 points</p>
                  <p>• Best Practices & Accessibility: 25 points</p>
                </div>
              </div>

              <form onSubmit={handleWrittenSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Written Solution / Notes for Instructor</label>
                  <textarea
                    rows={5}
                    placeholder="Provide your code notes, architectural decisions, or paste your textual solution here..."
                    value={writtenAnswerText}
                    onChange={(e) => setWrittenAnswerText(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-indigo-400" /> GitHub Repository URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://github.com/username/repo-name"
                      value={githubLink}
                      onChange={(e) => setGithubLink(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Live Preview / Deployment URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://live-app.vercel.app"
                      value={liveLink}
                      onChange={(e) => setLiveLink(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-3">
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-xl shadow-purple-500/25 flex items-center gap-2 transition-all"
                  >
                    <Send className="w-4 h-4" /> Submit Solution for Rubric Grading
                  </button>
                </div>
              </form>

            </div>
          )}

        </div>

        {/* Right Column: Playlist & Milestone Accordion */}
        <div className="lg:col-span-1 space-y-6">
          
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FastForward className="w-4 h-4 text-indigo-400" /> Course Syllabus
              </h3>
              <span className="text-xs font-mono text-indigo-400 font-bold bg-indigo-950/60 px-2.5 py-0.5 rounded border border-indigo-800/80">
                {selectedCourse.mode === 'bootcamp' ? 'Bootcamp Locked' : 'Marketplace'}
              </span>
            </div>

            <div className="space-y-6">
              {selectedCourse.milestones?.map((milestone) => (
                <div key={milestone.id} className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="line-clamp-1">{milestone.title}</span>
                    {milestone.isLocked ? <Lock className="w-3.5 h-3.5 text-rose-500" /> : <Unlock className="w-3.5 h-3.5 text-emerald-400" />}
                  </div>

                  {!milestone.isLocked && (
                    <div className="space-y-4 pl-3 border-l-2 border-indigo-500/30">
                      {milestone.modules.map((mod, moduleIndex) => {
                        const moduleAccessible = canAccessModule(milestone.order, moduleIndex);
                        return (
                        <div key={mod.id} className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">{mod.title}</h4>
                            {!isEnrolled && moduleAccessible && <span className="text-[10px] text-emerald-300 bg-emerald-950/50 border border-emerald-800 rounded px-2 py-0.5">FREE</span>}
                            {!moduleAccessible && <span className="text-[10px] text-rose-300 bg-rose-950/50 border border-rose-800 rounded px-2 py-0.5">PAID</span>}
                          </div>
                          <div className="space-y-1.5">
                            {mod.lessons.map((les) => {
                              const isCompleted = user.completedLessonIds.includes(les.id);
                              const isSelected = selectedLessonId === les.id;

                              return (
                                <button
                                  key={les.id}
                                  onClick={() => {
                                    if (!moduleAccessible) {
                                      alert('Free preview শেষ। এই মডিউল দেখতে পেমেন্ট করে পুরো কোর্স আনলক করুন।');
                                    } else if (les.isLocked && !isCompleted) {
                                      alert('This video lesson is locked! Complete the preceding video and pass its MCQ exam first.');
                                    } else {
                                      setSelectedLessonId(les.id);
                                      setActiveTab('video');
                                    }
                                  }}
                                  className={`w-full text-left p-3 rounded-2xl text-xs flex items-center justify-between transition-all ${
                                    isSelected
                                      ? 'bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 border border-indigo-500/50 text-white shadow-lg'
                                      : isCompleted
                                      ? 'bg-slate-950/60 border border-emerald-500/20 text-slate-300 hover:border-emerald-500/50'
                                      : (!moduleAccessible || les.isLocked)
                                      ? 'bg-slate-950/30 border border-slate-900 text-slate-600 cursor-not-allowed opacity-50'
                                      : 'bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-slate-300'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 overflow-hidden">
                                    {isCompleted ? (
                                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                    ) : (!moduleAccessible || les.isLocked) ? (
                                      <Lock className="w-4 h-4 text-rose-500 shrink-0" />
                                    ) : (
                                      <Play className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-indigo-400 fill-indigo-400' : 'text-slate-500'}`} />
                                    )}
                                    <span className="line-clamp-1 font-medium">{les.title}</span>
                                  </div>
                                  <span className="font-mono text-[10px] text-slate-500 ml-2">{les.duration}</span>
                                </button>
                              );
                            })}

                            {mod.writtenQuestion && (
                              <button
                                onClick={() => {
                                  setCurrentWrittenQuestion(mod.writtenQuestion);
                                  setActiveTab('written');
                                }}
                                className={`w-full text-left p-3 rounded-2xl text-xs flex items-center justify-between border transition-all ${
                                  activeTab === 'written' && currentWrittenQuestion?.id === mod.writtenQuestion.id
                                    ? 'bg-gradient-to-r from-amber-950 to-slate-900 border-amber-500/50 text-white shadow-lg'
                                    : 'bg-slate-950 hover:bg-slate-800/80 border-slate-800 text-amber-300'
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <FileText className="w-4 h-4 text-amber-400 shrink-0" />
                                  <span className="font-bold line-clamp-1">Written Task: {mod.writtenQuestion.title}</span>
                                </div>
                                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Rubric</span>
                              </button>
                            )}
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-2">
              <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-wider font-mono">
                <Award className="w-4 h-4" /> Next Milestone Unlock Rule
              </div>
              <p>Complete all 100% video lectures and attain &ge;70% marks in automated MCQ quizzes to instantly unlock the next milestone.</p>
            </div>

          </div>

        </div>

      </div>

      {/* Video MCQ Quiz Modal */}
      {showQuizModal && currentQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden text-slate-100 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-purple-900/60 to-slate-900 p-6 border-b border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Video Gate Verification Exam
                </span>
                <h3 className="text-xl font-bold mt-2 text-white">{currentQuiz.title}</h3>
              </div>
              <span className="text-xs font-mono text-slate-400">Min Pass: {currentQuiz.minPassPercentage}%</span>
            </div>

            {/* Questions Scrollbox */}
            <div className="p-6 space-y-8 max-h-[70vh] overflow-y-auto">
              {currentQuiz.questions.map((q: any, qIdx: number) => (
                <div key={q.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80 space-y-4">
                  <div className="flex items-start justify-between">
                    <span className="text-xs font-bold text-purple-400 font-mono uppercase">Question {qIdx + 1} ({q.points} pts)</span>
                    <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-mono capitalize">{q.type.replace('_', ' ')} Answer</span>
                  </div>
                  <p className="text-sm font-semibold text-white">{q.question}</p>

                  {q.codeSnippet && (
                    <pre className="p-4 rounded-xl bg-slate-900 font-mono text-xs text-indigo-300 border border-slate-800 overflow-x-auto">
                      <code>{q.codeSnippet}</code>
                    </pre>
                  )}

                  <div className="space-y-2 pt-2">
                    {q.options.map((opt: any) => {
                      const isSingle = q.type === 'single' || q.type === 'true_false' || q.type === 'code';
                      const isSelected = isSingle ? selectedAnswers[q.id] === opt.id : Array.isArray(selectedAnswers[q.id]) && (selectedAnswers[q.id] as string[]).includes(opt.id);

                      let styleClass = 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800';
                      if (isSelected) styleClass = 'bg-purple-950/60 border-purple-500 text-purple-200 font-semibold shadow-md shadow-purple-500/10';

                      if (quizSubmitted) {
                        if (opt.isCorrect) styleClass = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-semibold';
                        else if (isSelected && !opt.isCorrect) styleClass = 'bg-rose-950/80 border-rose-500 text-rose-200 line-through';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() => {
                            if (isSingle) {
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                            } else {
                              const currArr = Array.isArray(selectedAnswers[q.id]) ? (selectedAnswers[q.id] as string[]) : [];
                              if (currArr.includes(opt.id)) {
                                setSelectedAnswers((prev) => ({ ...prev, [q.id]: currArr.filter((i) => i !== opt.id) }));
                              } else {
                                setSelectedAnswers((prev) => ({ ...prev, [q.id]: [...currArr, opt.id] }));
                              }
                            }
                          }}
                          className={`w-full p-3.5 rounded-xl border text-xs text-left flex items-center justify-between transition-all ${styleClass}`}
                        >
                          <span>{opt.text}</span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1 font-mono">
                      <span className="text-amber-400 font-bold block">💡 Explanation:</span>
                      <p className="leading-relaxed">{q.explanation}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Modal Footer Actions */}
            <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex items-center justify-between">
              {quizSubmitted ? (
                <>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-300">Your Score:</span>
                    <span className={`text-2xl font-extrabold font-mono ${quizScore >= currentQuiz.minPassPercentage ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {quizScore}%
                    </span>
                    <span className="text-xs text-slate-400 font-mono">({quizScore >= currentQuiz.minPassPercentage ? 'PASSED 🎉' : 'FAILED - Retry Required'})</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {quizScore < currentQuiz.minPassPercentage && (
                      <button
                        onClick={() => { setSelectedAnswers({}); setQuizSubmitted(false); setQuizScore(0); }}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Retake Quiz
                      </button>
                    )}
                    <button
                      onClick={() => setShowQuizModal(false)}
                      className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                    >
                      Continue Lesson
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <button onClick={() => setShowQuizModal(false)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white">Cancel</button>
                  <button
                    onClick={handleQuizSubmit}
                    disabled={Object.keys(selectedAnswers).length < currentQuiz.questions.length}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-purple-500/25 transition-all disabled:opacity-50"
                  >
                    Submit Answers & Autograde
                  </button>
                </>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
