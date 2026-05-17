import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Video, PlusCircle, Clock, FileText, Sparkles, DollarSign, Users, Star, Mic, Camera, Monitor, UploadCloud, Scissors, PenTool } from 'lucide-react';
import { Course } from '../types';
import { AIAgentCenter } from '../components/AIAgentCenter';
import { RoleJourney } from '../components/RoleJourney';

export const TeacherDashboard: React.FC = () => {
  const { user, submissions, gradeSubmission, addStudioAsset, studioAssets, createCourse } = useApp();
  const [activeTab, setActiveTab] = useState<'studio' | 'builder' | 'review' | 'earnings' | 'ai'>('studio');

  // Studio Recording States
  const [recordingMode, setRecordingMode] = useState<'screen' | 'camera' | 'both'>('both');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const timerRef = useRef<any>(null);

  // Whiteboard State
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawColor, setDrawColor] = useState('#a855f7'); // purple-500
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // New Course Builder State
  const [courseTitle, setCourseTitle] = useState('');
  const [coursePrice, setCoursePrice] = useState('4500');
  const [courseCategory, setCourseCategory] = useState('Law Education');
  const [courseMode, setCourseMode] = useState<'bootcamp' | 'marketplace'>('bootcamp');
  const [outcomesText, setOutcomesText] = useState('ধারা ও বিধি সহজে বুঝুন\nপ্রতিটি ভিডিও শেষে MCQ দিন\nমডিউল শেষে লিখিত উত্তর জমা দিয়ে শিক্ষক ফিডব্যাক নিন');

  // Submission Grading Modal
  const [activeSub, setActiveSub] = useState<any>(null);
  const [gradeScore, setGradeScore] = useState('85');
  const [rubricQuality, setRubricQuality] = useState('35');
  const [rubricCompleteness, setRubricCompleteness] = useState('30');
  const [rubricBestPractices, setRubricBestPractices] = useState('20');
  const [gradeComment, setGradeComment] = useState('Great clean architecture and responsive layout!');
  const [allowResubmit, setAllowResubmit] = useState(false);

  // Start / Stop Recording Simulator
  const handleToggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      timerRef.current = setInterval(() => {
        setRecordingTime((p) => p + 1);
      }, 1000);
    } else {
      setIsRecording(false);
      clearInterval(timerRef.current);
      // Save simulated asset
      addStudioAsset({
        title: `Studio Lecture Capture - ${recordingMode.toUpperCase()}`,
        duration: `${Math.floor(recordingTime / 60)}m ${recordingTime % 60}s`,
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        status: 'raw',
        thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98aedd04e11?w=400&auto=format&fit=crop&q=80',
      });
      setRecordingTime(0);
      alert('Recording saved to LearnHub Studio Library! You can now trim, blur, or attach subtitles.');
    }
  };

  // Canvas Drawing Handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.beginPath();
        ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
      }
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = drawColor;
        ctx.lineWidth = 4;
        ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
        ctx.stroke();
      }
    }
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  // Course Builder Submission
  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitle.trim()) return;

    const newCourse: Course = {
      id: `course-${Date.now()}`,
      title: courseTitle,
      banglaTitle: courseTitle,
      slug: courseTitle.toLowerCase().replace(/\s+/g, '-'),
      mode: courseMode,
      category: courseCategory,
      instructor: {
        id: user.id,
        name: user.name,
        title: 'LearnHub Master Instructor',
        avatar: user.avatar,
        bio: 'Expert educator crafting interactive milestones.',
        rating: 5.0,
        studentsCount: 1,
      },
      price: parseFloat(coursePrice) || 3500,
      originalPrice: (parseFloat(coursePrice) || 3500) * 2,
      thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
      rating: 5.0,
      reviewCount: 1,
      enrolledCount: 0,
      level: 'All Levels',
      outcomes: outcomesText.split('\n').filter(Boolean),
      requirements: ['Enthusiasm to learn and code!'],
      milestones: [
        {
          id: `ms-${Date.now()}`,
          courseId: `course-${Date.now()}`,
          title: 'Milestone 1: Fundamentals & Core Architecture',
          description: 'Introduction to the ecosystem and primary setups.',
          order: 1,
          isLocked: false,
          modules: [
            {
              id: `mod-${Date.now()}`,
              milestoneId: `ms-${Date.now()}`,
              title: 'Module 1: First Application Build',
              order: 1,
              isLocked: false,
              lessons: [
                {
                  id: `les-${Date.now()}`,
                  moduleId: `mod-${Date.now()}`,
                  title: '1. Welcome & Environment Configuration',
                  duration: '15:00',
                  videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                  isLocked: false,
                  summary: 'Let us start by setting up our tooling and IDEs.',
                  resources: [],
                }
              ]
            }
          ]
        }
      ],
      reviews: [],
      announcements: [],
      faqs: [],
      certificateRule: 'Complete all lessons and automated MCQ exams.',
    };

    createCourse(newCourse);
    alert('New course built and published successfully to the LearnHub Catalog!');
    setCourseTitle('');
    setActiveTab('studio');
  };

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSub) return;
    gradeSubmission(
      activeSub.id,
      parseInt(gradeScore) || 85,
      {
        codeQuality: parseInt(rubricQuality) || 35,
        completeness: parseInt(rubricCompleteness) || 30,
        bestPractices: parseInt(rubricBestPractices) || 20,
      },
      gradeComment,
      allowResubmit
    );
    alert('Submission graded successfully with rubric metrics!');
    setActiveSub(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-left">
      <RoleJourney role="teacher" />
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-slate-900 border border-purple-500/30 rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="flex items-center space-x-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-600 to-amber-500 flex items-center justify-center text-white shadow-xl">
            <Video className="w-8 h-8" />
          </div>
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono text-[10px] uppercase font-bold border border-purple-500/30">
              Teacher Studio & Instructor Suite
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Instructor Studio Suite</h1>
            <p className="text-xs text-slate-400 font-mono">Record, edit, build courses, and mark written assignments.</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 overflow-x-auto w-full sm:w-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('studio')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'studio' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Video className="w-3.5 h-3.5" /> Recording Studio
          </button>
          <button
            onClick={() => setActiveTab('builder')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'builder' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5" /> Course Builder
          </button>
          <button
            onClick={() => setActiveTab('review')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 relative ${
              activeTab === 'review' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" /> Submission Review
            {submissions.filter((s) => s.status === 'pending').length > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('earnings')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'earnings' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" /> Earnings
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'ai' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> AI Agents
          </button>
        </div>
      </div>

      {/* Tab 1: Recording Studio */}
      {activeTab === 'studio' && (
        <div className="space-y-8">
          
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-pink-400">In-Browser WebRTC Capture Engine</span>
                <h3 className="text-xl font-bold text-white mt-1">Live Camera & Screen Recorder + Whiteboard</h3>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-400">Source:</span>
                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
                  <button
                    onClick={() => setRecordingMode('screen')}
                    className={`px-3 py-1 rounded-lg flex items-center gap-1 ${recordingMode === 'screen' ? 'bg-slate-800 text-pink-400 font-bold' : 'text-slate-400'}`}
                  >
                    <Monitor className="w-3.5 h-3.5" /> Screen
                  </button>
                  <button
                    onClick={() => setRecordingMode('camera')}
                    className={`px-3 py-1 rounded-lg flex items-center gap-1 ${recordingMode === 'camera' ? 'bg-slate-800 text-pink-400 font-bold' : 'text-slate-400'}`}
                  >
                    <Camera className="w-3.5 h-3.5" /> Camera
                  </button>
                  <button
                    onClick={() => setRecordingMode('both')}
                    className={`px-3 py-1 rounded-lg flex items-center gap-1 ${recordingMode === 'both' ? 'bg-pink-600 text-white font-bold' : 'text-slate-400'}`}
                  >
                    <Monitor className="w-3.5 h-3.5" /> + <Camera className="w-3.5 h-3.5" /> Both
                  </button>
                </div>
              </div>
            </div>

            {/* Simulated Recording Viewfinder Box */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
              
              {/* Screen Content Simulation */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between bg-slate-900 text-slate-300 font-mono text-xs select-none pointer-events-none">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-pink-400 font-bold">VSCode - App.tsx - LearnHub Workspace</span>
                  <span className="text-slate-500">Live Preview: http://localhost:3000</span>
                </div>
                <div className="space-y-1 text-slate-400">
                  <p className="text-purple-400"><span className="text-pink-500">import</span> React, &#123; useState &#125; <span className="text-pink-500">from</span> &apos;react&apos;;</p>
                  <p><span className="text-pink-500">export const</span> <span className="text-yellow-300">App</span> = () =&gt; &#123;</p>
                  <p className="pl-4"><span className="text-pink-500">const</span> [state, setState] = <span className="text-indigo-400">useState</span>(true);</p>
                  <p className="pl-4"><span className="text-pink-500">return</span> &lt;<span className="text-indigo-400">div</span> className=&quot;app-container&quot;&gt;Hello World&lt;/<span className="text-indigo-400">div</span>&gt;;</p>
                  <p>&#125;;</p>
                </div>
                <div className="text-[10px] text-slate-500 flex items-center gap-4">
                  <span>UTF-8</span>
                  <span>TypeScript React</span>
                  <span>Prettier Verified</span>
                </div>
              </div>

              {/* Whiteboard Overlay Canvas */}
              <canvas
                ref={canvasRef}
                width={800}
                height={450}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                className="absolute inset-0 z-10 cursor-crosshair"
              />

              {/* Webcam Picture-in-Picture Box */}
              {(recordingMode === 'camera' || recordingMode === 'both') && (
                <div className="absolute bottom-4 right-4 w-40 sm:w-48 aspect-video bg-slate-950 rounded-xl border-2 border-pink-500 overflow-hidden shadow-2xl z-20 flex items-center justify-center">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover filter saturate-150" />
                  <div className="absolute bottom-1 left-1 bg-slate-950/80 px-1.5 py-0.5 rounded text-[9px] text-pink-300 flex items-center gap-1 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> {user.name}
                  </div>
                </div>
              )}

              {/* Recording Status Overlay Indicator */}
              {isRecording && (
                <div className="absolute top-4 left-4 bg-rose-600/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-white flex items-center gap-2 shadow-2xl z-30 animate-pulse">
                  <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
                  <span>RECORDING LIVE • {Math.floor(recordingTime / 60)}m {recordingTime % 60}s</span>
                </div>
              )}

              {/* Whiteboard Drawing Tools Floating Bar */}
              <div className="absolute top-4 right-4 bg-slate-950/90 backdrop-blur-md p-2 rounded-xl border border-slate-800 flex items-center gap-2 shadow-xl z-30">
                <span className="text-[10px] font-mono text-slate-400 font-bold flex items-center gap-1 px-1">
                  <PenTool className="w-3 h-3 text-purple-400" /> Draw:
                </span>
                <input
                  type="color"
                  value={drawColor}
                  onChange={(e) => setDrawColor(e.target.value)}
                  className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer"
                />
                <button
                  onClick={clearCanvas}
                  className="px-2 py-1 rounded bg-slate-800 text-[10px] font-semibold text-slate-300 hover:text-white"
                >
                  Clear
                </button>
              </div>

            </div>

            {/* Recording & Studio Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 text-xs text-slate-300">
                  <Mic className="w-4 h-4 text-emerald-400" />
                  <span>Mic: MacBook Pro Default Audio</span>
                </div>
                <button
                  onClick={() => alert('Uploaded slides converted to high-res PDF overlay.')}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-2 border border-slate-700"
                >
                  <UploadCloud className="w-4 h-4 text-indigo-400" /> Upload Slides / PDF
                </button>
              </div>

              <button
                onClick={handleToggleRecording}
                className={`px-8 py-3 rounded-2xl font-bold text-xs shadow-xl flex items-center gap-2 transition-all ${
                  isRecording
                    ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                    : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white shadow-pink-500/25'
                }`}
              >
                {isRecording ? (
                  <>Stop Recording & Save to Library</>
                ) : (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block animate-ping"></span> Start Recording Studio Session
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Library of Recorded Clips & Basic Video Editing */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Scissors className="w-5 h-5 text-pink-400" /> Recorded Clips & Trimming Workbench
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {studioAssets.map((asset) => (
                <div key={asset.id} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 uppercase">{asset.status}</span>
                      <h4 className="text-base font-bold text-white line-clamp-1">{asset.title}</h4>
                      <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3" /> {asset.duration} • Recorded {asset.createdAt}
                      </span>
                    </div>
                    <img src={asset.thumbnail} alt={asset.title} className="w-24 h-16 rounded-xl object-cover" />
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => alert('Basic Trim Timeline loaded. Drag markers to crop intro and outro silence.')}
                      className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 rounded-xl flex items-center justify-center gap-1"
                    >
                      <Scissors className="w-3.5 h-3.5 text-pink-400" /> Trim Video
                    </button>
                    <button
                      onClick={() => alert('AI Subtitle Generator generated English & Bengali SRT transcripts automatically.')}
                      className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 rounded-xl flex items-center justify-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> AI Subtitles
                    </button>
                    <button
                      onClick={() => alert('Exporting HLS encrypted stream directly into your Course Builder library.')}
                      className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center shadow"
                    >
                      Export
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Tab 2: Course Builder */}
      {activeTab === 'builder' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8">
          <div>
            <span className="text-xs font-mono font-bold text-purple-400">Interactive Curriculum Authoring</span>
            <h2 className="text-2xl font-bold text-white mt-1">Create New Course / Bootcamp Path</h2>
          </div>

          <form onSubmit={handleCreateCourse} className="space-y-6 max-w-3xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 block">Course Title</label>
                <input
                  type="text"
                  placeholder="e.g. Master Next.js 15 & AI Microservices"
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 block">Price (BDT)</label>
                <input
                  type="text"
                  placeholder="4500"
                  value={coursePrice}
                  onChange={(e) => setCoursePrice(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 block">Category</label>
                <select
                  value={courseCategory}
                  onChange={(e) => setCourseCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="Law Education">Law Education</option>
                  <option value="School Textbook">School Textbook</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Fullstack Frameworks">Fullstack Frameworks</option>
                  <option value="Data Science & AI">Data Science & AI</option>
                  <option value="Design">Design</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 block">Enrollment Journey Architecture</label>
                <select
                  value={courseMode}
                  onChange={(e) => setCourseMode(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="bootcamp">Bootcamp Mode (Sequential Unlocks & Deadlines)</option>
                  <option value="marketplace">Marketplace Mode (Udemy Style Lifetime Access)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 block">Course Outcomes (One per line)</label>
              <textarea
                rows={4}
                value={outcomesText}
                onChange={(e) => setOutcomesText(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-white focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono"
              />
            </div>

            <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-xs text-purple-200 space-y-2">
              <div className="font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" /> Automated HLS Transcoding & DRM Assignment
              </div>
              <p>Upon publishing, your course videos will be uploaded to our cloud vault, generating multi-DRM playback tokens automatically.</p>
            </div>

            <button
              type="submit"
              className="px-8 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-purple-500/25 transition-all"
            >
              <PlusCircle className="w-4 h-4" /> Publish New Course & Attach Studio Assets
            </button>
          </form>

        </div>
      )}

      {/* Tab 3: Submission Review (Grading Queue) */}
      {activeTab === 'review' && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-400" /> Student Submissions & Rubric Marking Queue
          </h2>

          <div className="space-y-4">
            {submissions.map((sub) => (
              <div key={sub.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <img src={sub.studentAvatar} alt={sub.studentName} className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500/50" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white">{sub.studentName}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                        sub.status === 'graded' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {sub.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1">{sub.textAnswer}</p>
                    {sub.githubUrl && (
                      <a href={sub.githubUrl} target="_blank" rel="noreferrer" className="text-[11px] text-indigo-400 hover:underline block font-mono">
                        GitHub: {sub.githubUrl}
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  {sub.status === 'graded' ? (
                    <span className="px-4 py-2 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs border border-slate-800">
                      Score: {sub.score}/100
                    </span>
                  ) : (
                    <button
                      onClick={() => setActiveSub(sub)}
                      className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-purple-500/25 transition-all"
                    >
                      Grade Submission
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Grading Modal Drawer */}
          {activeSub && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
              <div className="bg-slate-900 border border-slate-700 w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden text-slate-100 p-6 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-xs font-mono text-amber-400 font-bold">Rubric Assessment Engine</span>
                    <h3 className="text-lg font-bold text-white mt-1">Grading: {activeSub.studentName}</h3>
                  </div>
                  <button onClick={() => setActiveSub(null)} className="text-xs text-slate-400 hover:text-white">Close</button>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs space-y-2">
                  <span className="text-slate-400 font-bold block">Student Solution:</span>
                  <p className="text-slate-200">{activeSub.textAnswer}</p>
                  {activeSub.liveUrl && (
                    <p className="text-emerald-400 pt-2">Live Demo: <a href={activeSub.liveUrl} target="_blank" rel="noreferrer" className="underline">{activeSub.liveUrl}</a></p>
                  )}
                </div>

                <form onSubmit={handleGradeSubmit} className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">Code Quality (/40)</label>
                      <input
                        type="text"
                        value={rubricQuality}
                        onChange={(e) => { setRubricQuality(e.target.value); setGradeScore(String(parseInt(e.target.value || '0') + parseInt(rubricCompleteness || '0') + parseInt(rubricBestPractices || '0'))); }}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-center text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">Completeness (/35)</label>
                      <input
                        type="text"
                        value={rubricCompleteness}
                        onChange={(e) => { setRubricCompleteness(e.target.value); setGradeScore(String(parseInt(rubricQuality || '0') + parseInt(e.target.value || '0') + parseInt(rubricBestPractices || '0'))); }}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-center text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">Best Practices (/25)</label>
                      <input
                        type="text"
                        value={rubricBestPractices}
                        onChange={(e) => { setRubricBestPractices(e.target.value); setGradeScore(String(parseInt(rubricQuality || '0') + parseInt(rubricCompleteness || '0') + parseInt(e.target.value || '0'))); }}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-center text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 block mb-1 font-bold">Total Score: <span className="text-emerald-400 font-mono text-base">{gradeScore} / 100</span></label>
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 block mb-1 font-semibold">Teacher Feedback & Comment</label>
                    <textarea
                      rows={3}
                      value={gradeComment}
                      onChange={(e) => setGradeComment(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="resubmit"
                      checked={allowResubmit}
                      onChange={(e) => setAllowResubmit(e.target.checked)}
                      className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-purple-600 focus:ring-purple-500"
                    />
                    <label htmlFor="resubmit" className="text-xs text-rose-400 font-semibold cursor-pointer">Require Student Resubmission (Failed Rubric Criteria)</label>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button type="button" onClick={() => setActiveSub(null)} className="px-4 py-2 text-xs text-slate-400 hover:text-white">Cancel</button>
                    <button type="submit" className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-500/25">
                      Save Grade & Notify Student
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
      )}

      {/* Tab 5: AI Agents */}
      {activeTab === 'ai' && (
        <AIAgentCenter role="teacher" />
      )}

      {/* Tab 4: Earnings & Marketplace Revenue */}
      {activeTab === 'earnings' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>TOTAL REVENUE (BDT)</span>
                <DollarSign className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-3xl font-black text-white font-mono">৳3,45,200</p>
              <p className="text-[11px] text-emerald-400">+14.5% from last month</p>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>ACTIVE ENROLLMENTS</span>
                <Users className="w-4 h-4 text-indigo-400" />
              </div>
              <p className="text-3xl font-black text-white font-mono">1,420</p>
              <p className="text-[11px] text-indigo-400">Bootcamp + Marketplace</p>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>AVERAGE RATING</span>
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              </div>
              <p className="text-3xl font-black text-white font-mono">4.9 / 5.0</p>
              <p className="text-[11px] text-amber-400">Based on 680 reviews</p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-white">Payout Methods & Commission Breakdown</h3>
              <span className="text-xs text-slate-400 font-mono">Platform Fee: 15%</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300">
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 font-mono">
                <div className="flex items-center justify-between text-pink-400 font-bold">
                  <span>bKash Instant Transfer</span>
                  <span className="text-emerald-400">Primary</span>
                </div>
                <p>Account: +880 1712-XXXXXX</p>
                <p className="text-[11px] text-slate-500">Instant automatic settlement on 1st & 15th of each month.</p>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 font-mono">
                <div className="flex items-center justify-between text-indigo-400 font-bold">
                  <span>Bank Wire / SSLCommerz</span>
                  <span className="text-slate-500">Backup</span>
                </div>
                <p>Routing: 095271822 • DBBL Bank</p>
                <p className="text-[11px] text-slate-500">Standard 2-day ACH settlement window.</p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
