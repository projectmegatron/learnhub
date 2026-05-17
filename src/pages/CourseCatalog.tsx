import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Sparkles, ShoppingBag, Star, Play } from 'lucide-react';

interface CatalogProps {
  initialMode?: 'bootcamp' | 'marketplace';
}

export const CourseCatalog: React.FC<CatalogProps> = ({ initialMode = 'bootcamp' }) => {
  const { courses, lang, setSelectedCourse, setCurrentPage } = useApp();
  const [activeMode, setActiveMode] = useState<'bootcamp' | 'marketplace'>(initialMode);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Law Education', 'School Textbook', 'Web Development', 'Fullstack Frameworks', 'Data Science & AI', 'Design'];

  const filteredCourses = courses.filter((course) => {
    const matchesMode = course.mode === activeMode;
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.banglaTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesMode && matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          {activeMode === 'bootcamp' ? (
            <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent flex items-center justify-center gap-2">
              <Sparkles className="w-8 h-8 text-indigo-400" /> {lang === 'en' ? 'Bootcamp & Milestone Paths' : 'বুটক্যাম্প ও মাইলস্টোন কোর্সসমূহ'}
            </span>
          ) : (
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center justify-center gap-2">
              <ShoppingBag className="w-8 h-8 text-purple-400" /> {lang === 'en' ? 'Course Marketplace' : 'উডেমি স্টাইল কোর্স মার্কেটপ্লেস'}
            </span>
          )}
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          {activeMode === 'bootcamp'
            ? 'Structured law-first learning with free first module preview, video MCQ gates, rubric marking, and dedicated teacher support.'
            : 'Explore individual premium expert courses with lifetime access, offline DRM download option, and student reviews.'}
        </p>

        {/* Mode Switcher Tabs */}
        <div className="inline-flex p-1.5 bg-slate-900 border border-slate-800 rounded-2xl mx-auto shadow-xl">
          <button
            onClick={() => setActiveMode('bootcamp')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs transition-all ${
              activeMode === 'bootcamp' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Bootcamp Mode
          </button>
          <button
            onClick={() => setActiveMode('marketplace')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs transition-all ${
              activeMode === 'marketplace' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25' : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4" /> Marketplace Mode
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat ? 'bg-slate-800 text-indigo-400 border border-indigo-500/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder={lang === 'en' ? 'Search courses, instructors...' : 'কোর্স বা শিক্ষক খুঁজুন...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

      </div>

      {/* Course List Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-slate-800">
          <p className="text-slate-400 text-sm">No courses found matching your search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {filteredCourses.map((course) => (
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
                  {course.mode === 'bootcamp' ? <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> : <ShoppingBag className="w-3.5 h-3.5 text-purple-400" />}
                  <span>{course.freePreviewModuleCount ? `${course.freePreviewModuleCount} Free Module` : course.mode === 'bootcamp' ? 'Milestone System' : 'Lifetime Access'}</span>
                </div>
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
                    <Play className="w-3.5 h-3.5 fill-white" /> {lang === 'en' ? 'Details' : 'বিস্তারিত'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
