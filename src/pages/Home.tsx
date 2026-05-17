import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, ShoppingBag, ShieldCheck, Video, CheckCircle2, Play, ArrowRight, Star, Users, BookOpen } from 'lucide-react';

export const Home: React.FC = () => {
  const { lang, setCurrentPage, courses, setSelectedCourse } = useApp();

  const bootcampCourses = courses.filter((c) => c.mode === 'bootcamp');
  const marketCourses = courses.filter((c) => c.mode === 'marketplace');

  return (
    <div className="space-y-20 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 sm:pt-20 pb-16 border-b border-slate-900">
        
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          {/* Top Badge */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 mb-8 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
              <span>{lang === 'en' ? 'Now Live: Multi-DRM Encrypted Stream & Teacher Studio' : 'এখন লাইভ: মাল্টি-ডিআরএম এনক্রিপ্টেড স্ট্রিম ও নিজস্ব স্টুডিও'}</span>
            </div>
          </div>

          <div className="text-center max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
              {lang === 'en' ? (
                <>
                  The Next-Gen <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Bangla & English</span> Learning Hub
                </>
              ) : (
                <>
                  নেক্সট-জেন <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">বাংলা ও ইংরেজি</span> লার্নিং হাব
                </>
              )}
            </h1>

            <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
              {lang === 'en'
                ? 'Start with law education first—PRB, CrPC, Penal Code and Evidence Act—then expand into school textbooks and other subjects with secure video, free preview modules and teacher-marked assignments.'
                : 'প্রথমে আইন শিক্ষা—পিআরবি, সিআরপিসি, দণ্ডবিধি ও সাক্ষ্য আইন; পরে বিদ্যালয়ের পাঠ্যবই ও অন্যান্য বিষয়ের জন্য ফ্রি প্রিভিউ, সিকিউর ভিডিও, MCQ ও শিক্ষক মার্কিংসহ কমপ্লিট LMS।'}
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setCurrentPage('courses-bootcamp')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-3 transition-all text-sm transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <span>{lang === 'en' ? 'Explore Bootcamp Mode' : 'বুটক্যাম্প মোড এক্সপ্লোর করুন'}</span>
                <ArrowRight className="w-4 h-4 text-white/80" />
              </button>

              <button
                onClick={() => setCurrentPage('courses-market')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold border border-slate-700 flex items-center justify-center gap-3 shadow-lg transition-all text-sm"
              >
                <ShoppingBag className="w-5 h-5 text-purple-400" />
                <span>{lang === 'en' ? 'Browse Marketplace' : 'মার্কেটপ্লেস দেখুন'}</span>
              </button>
            </div>

            {/* Feature Highlights Banner */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 max-w-3xl mx-auto text-left">
              <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl space-y-1">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
                <h4 className="text-xs font-bold text-slate-200">Secure Law Lectures</h4>
                <p className="text-[11px] text-slate-400">DRM & dynamic watermark</p>
              </div>
              <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl space-y-1">
                <Video className="w-6 h-6 text-pink-400" />
                <h4 className="text-xs font-bold text-slate-200">In-Browser Studio</h4>
                <p className="text-[11px] text-slate-400">Record, trim & whiteboard</p>
              </div>
              <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl space-y-1">
                <CheckCircle2 className="w-6 h-6 text-indigo-400" />
                <h4 className="text-xs font-bold text-slate-200">Free Preview + Paywall</h4>
                <p className="text-[11px] text-slate-400">MCQ, written & teacher mark</p>
              </div>
              <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl space-y-1">
                <Users className="w-6 h-6 text-purple-400" />
                <h4 className="text-xs font-bold text-slate-200">Multi-Teacher Hub</h4>
                <p className="text-[11px] text-slate-400">Udemy style marketplace</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Security Showcase Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl text-left">
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-800">
                Widevine + PlayReady + FairPlay
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Bank-Grade Video Protection & Dynamic Watermark Shield
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Every video is transcoded into encrypted HLS segments. Signed JWT playback URLs automatically expire within seconds. Floating dynamic watermarks display the student&apos;s phone, email, and IP address across the screen to eliminate screen-recording piracy.
              </p>
              <div className="flex items-center space-x-4 pt-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" /> Right-Click Block
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" /> DevTools Sniffer
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-pink-400" /> Device Limit Lock
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 w-full md:w-80 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                <span>DRM ENGINE LIVE</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <div className="space-y-1 text-slate-300">
                <p className="text-indigo-400">&gt; JWT_TOKEN: valid_3600s</p>
                <p>&gt; HLS_AES_128: Key_Synced</p>
                <p>&gt; Watermark: tanvir.dev@gmail.com</p>
                <p>&gt; IP_Filter: 103.142.188.42 OK</p>
              </div>
              <button
                onClick={() => setCurrentPage('security-logs')}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-indigo-400 text-center rounded-lg border border-slate-700 font-sans text-xs transition-colors"
              >
                Inspect Live DRM Logs &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Bootcamp Courses Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Programming Hero Style
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">Bootcamp & Milestone Journeys</h2>
          </div>
          <button
            onClick={() => setCurrentPage('courses-bootcamp')}
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
          >
            View All Bootcamps <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bootcampCourses.map((course) => (
            <div
              key={course.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-indigo-500/50 transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => { setSelectedCourse(course); setCurrentPage('course-details'); }}
            >
              <div className="relative aspect-video overflow-hidden bg-slate-950">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-indigo-500/50 text-[11px] font-semibold text-indigo-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Milestone Progression
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="bg-slate-800 px-2.5 py-0.5 rounded text-slate-300">{course.category}</span>
                    <span className="flex items-center gap-1 text-amber-400 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {course.rating} ({course.reviewCount})
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-2">
                    {lang === 'en' ? course.title : course.banglaTitle}
                  </h3>
                  <div className="flex items-center gap-2 mt-3 text-xs text-slate-400">
                    <img src={course.instructor.avatar} alt={course.instructor.name} className="w-6 h-6 rounded-full object-cover" />
                    <span>{course.instructor.name}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold text-emerald-400 font-mono">৳{course.price}</span>
                    <span className="text-xs text-slate-500 line-through ml-2">৳{course.originalPrice}</span>
                  </div>
                  <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1 shadow-md shadow-indigo-500/20 transition-all">
                    <Play className="w-3.5 h-3.5 fill-white" /> {lang === 'en' ? 'View Roadmap' : 'রোডম্যাপ দেখুন'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Marketplace Courses Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-wider">
              <ShoppingBag className="w-4 h-4" /> Udemy Style Marketplace
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">Multi-Teacher Premium Courses</h2>
          </div>
          <button
            onClick={() => setCurrentPage('courses-market')}
            className="text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors"
          >
            View All Marketplace Courses <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {marketCourses.map((course) => (
            <div
              key={course.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-purple-500/50 transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => { setSelectedCourse(course); setCurrentPage('course-details'); }}
            >
              <div className="relative aspect-video overflow-hidden bg-slate-950">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-purple-500/50 text-[11px] font-semibold text-purple-300 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-purple-400" /> Lifetime Access
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="bg-slate-800 px-2.5 py-0.5 rounded text-slate-300">{course.category}</span>
                    <span className="flex items-center gap-1 text-amber-400 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {course.rating} ({course.reviewCount})
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-2">
                    {lang === 'en' ? course.title : course.banglaTitle}
                  </h3>
                  <div className="flex items-center gap-2 mt-3 text-xs text-slate-400">
                    <img src={course.instructor.avatar} alt={course.instructor.name} className="w-6 h-6 rounded-full object-cover" />
                    <span>{course.instructor.name}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold text-emerald-400 font-mono">৳{course.price}</span>
                    <span className="text-xs text-slate-500 line-through ml-2">৳{course.originalPrice}</span>
                  </div>
                  <button className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center gap-1 shadow-md shadow-purple-500/20 transition-all">
                    Enroll Now &rarr;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
