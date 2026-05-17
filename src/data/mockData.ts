import { Course, SecurityLog, Submission, User, RecordedAsset } from '../types';

export const mockCurrentUser: User = {
  id: 'stu-101',
  name: 'Tanvir Ahmed',
  email: 'tanvir.dev@gmail.com',
  phone: '+880 1712-345678',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  enrolledCourseIds: ['course-market-1'],
  wishlistCourseIds: ['course-market-2'],
  completedLessonIds: ['lesson-1', 'lesson-2'],
  passedQuizIds: ['quiz-1'],
  passedModuleIds: ['module-1'],
  ipAddress: '103.142.188.42 (Dhaka, BD)',
  deviceInfo: 'MacBook Pro - Chrome (macOS)',
  activeSessionsCount: 1,
};

export const mockTeachers = [
  {
    id: 'instructor-1',
    name: 'Jhankar Mahbub',
    title: 'Senior Web Architect & Founder',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    bio: 'Passionate about teaching complex web technologies in simple, entertaining Bangla. Ex-Senior Software Engineer.',
    rating: 4.9,
    studentsCount: 125000,
  },
  {
    id: 'instructor-2',
    name: 'Anisul Islam',
    title: 'Fullstack Educator & Mobile Expert',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    bio: 'Helping millions of Bengali students master C, Java, Python, and React Native through structured roadmaps.',
    rating: 4.8,
    studentsCount: 98000,
  },
  {
    id: 'instructor-3',
    name: 'Dr. Angela Yu',
    title: 'Lead Instructor at App Brewery',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    bio: 'Doctor turned developer. I have taught over 1 million students worldwide how to code and change their lives.',
    rating: 4.9,
    studentsCount: 450000,
  }
];

export const mockCourses: Course[] = [

  {
    id: 'course-law-1',
    title: 'Bangladesh Law Mastery: PRB, CrPC, Penal Code & Evidence Act',
    banglaTitle: 'বাংলাদেশ আইন শিক্ষা: পিআরবি, সিআরপিসি, দণ্ডবিধি ও সাক্ষ্য আইন',
    slug: 'bangladesh-law-mastery-prb-crpc-penal-code-evidence',
    mode: 'bootcamp',
    category: 'Law Education',
    instructor: {
      id: 'instructor-law-1',
      name: 'Adv. Md. Rahman',
      title: 'Law Instructor & Police Promotion Exam Mentor',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
      bio: 'বাংলাদেশ পুলিশ পদোন্নতি, আইন পরীক্ষা ও বাস্তব তদন্ত-কেন্দ্রিক আইন শিক্ষা সহজ বাংলায় শেখান।',
      rating: 4.9,
      studentsCount: 18500,
    },
    price: 2500,
    originalPrice: 5000,
    thumbnail: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewCount: 1240,
    enrolledCount: 8450,
    level: 'All Levels',
    freePreviewModuleCount: 1,
    freePreviewLessonCount: 3,
    freePreviewNote: 'প্রথম মডিউল সম্পূর্ণ ফ্রি প্রিভিউ। কোর্স ক্রিয়েটর চাইলে এই সংখ্যা বাড়াতে/কমাতে পারবেন।',
    outcomes: [
      'পিআরবি, সিআরপিসি, দণ্ডবিধি ও সাক্ষ্য আইন ধারাভিত্তিক সহজভাবে বুঝতে পারবেন',
      'প্রত্যেক ভিডিও শেষে MCQ দিয়ে নিজের প্রস্তুতি যাচাই করতে পারবেন',
      'মডিউল শেষে লিখিত প্রশ্নের উত্তর আপলোড করে শিক্ষক কর্তৃক মার্ক ও ফিডব্যাক পাবেন',
      'বাংলাদেশ পুলিশ পদোন্নতি ও আইন পরীক্ষার জন্য গুরুত্বপূর্ণ ধারা/বিধি আলাদা করে আয়ত্ত করতে পারবেন',
      'কেস স্টাডি, তদন্ত, তল্লাশি, গ্রেপ্তার, জব্দ, সাক্ষ্য ও রিপোর্ট লেখার বাস্তব প্রয়োগ শিখবেন',
      'কোর্স শেষে ভেরিফাইযোগ্য সার্টিফিকেট পাবেন'
    ],
    requirements: [
      'আইন বিষয়ে আগ্রহ থাকলেই শুরু করা যাবে',
      'পুলিশ/আইন পরীক্ষা প্রস্তুতি বা সাধারণ আইন জ্ঞান—দুই ক্ষেত্রেই উপযোগী',
      'মোবাইল বা কম্পিউটার থেকে ভিডিও, MCQ ও লিখিত উত্তর জমা দেওয়া যাবে'
    ],
    certificateRule: 'ফ্রি প্রিভিউ বাদে সব পেইড মডিউল সম্পন্ন, প্রতিটি ভিডিও MCQ পাস, এবং মডিউল ফাইনাল লিখিত অ্যাসাইনমেন্টে গড়ে কমপক্ষে ৭০% নম্বর অর্জন করতে হবে।',
    announcements: [
      {
        id: 'law-ann-1',
        title: 'প্রথম মডিউল ফ্রি: পিআরবি পরিচিতি ও আইন পড়ার পদ্ধতি',
        date: 'May 17, 2026',
        content: 'নতুন শিক্ষার্থীরা পেমেন্ট ছাড়াই প্রথম মডিউল দেখে কোর্সের মান যাচাই করতে পারবেন। এরপর বাকি মডিউল আনলক করতে পেমেন্ট প্রয়োজন।'
      }
    ],
    faqs: [
      { question: 'প্রথম মডিউল কি ফ্রি?', answer: 'হ্যাঁ। এই কোর্সে প্রথম মডিউল সম্পূর্ণ ফ্রি প্রিভিউ হিসেবে খোলা আছে। শিক্ষক চাইলে কোর্সভেদে কতটুকু ফ্রি থাকবে তা নির্ধারণ করতে পারবেন।' },
      { question: 'লিখিত উত্তর কে মার্ক করবে?', answer: 'কোর্স শিক্ষক/মার্কার রুব্রিক অনুযায়ী মার্ক, মন্তব্য এবং প্রয়োজনে পুনরায় জমার সুযোগ দেবেন।' },
      { question: 'ভিডিও কি ডাউনলোড করা যাবে?', answer: 'ওয়েবে সরাসরি ডাউনলোড নয়; HLS/DRM, signed token এবং dynamic watermark দিয়ে সুরক্ষিত playback থাকবে।' }
    ],
    milestones: [
      {
        id: 'law-ms-1',
        courseId: 'course-law-1',
        title: 'Milestone 1: আইন পড়ার ভিত্তি ও PRB পরিচিতি',
        description: 'আইন পড়ার কৌশল, ধারা/বিধি মনে রাখার পদ্ধতি এবং পিআরবি-এর গুরুত্বপূর্ণ কাঠামো।',
        order: 1,
        isLocked: false,
        modules: [
          {
            id: 'law-module-1',
            milestoneId: 'law-ms-1',
            title: 'Module 1: আইন শিক্ষা শুরু—ফ্রি প্রিভিউ',
            order: 1,
            isLocked: false,
            lessons: [
              {
                id: 'law-lesson-1',
                moduleId: 'law-module-1',
                title: '১. আইন কীভাবে পড়বেন: ধারা, বিধি ও কেস-ভিত্তিক পদ্ধতি',
                duration: '12:30',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                isLocked: false,
                quizId: 'quiz-law-1',
                summary: 'আইন মুখস্থ নয়—ধারা/বিধির উদ্দেশ্য, উপাদান, ব্যতিক্রম ও বাস্তব উদাহরণ মিলিয়ে শেখার পদ্ধতি।',
                resources: [
                  { name: 'আইন পড়ার নোট PDF', url: '#' },
                  { name: 'ধারা মনে রাখার টেমপ্লেট', url: '#' }
                ]
              },
              {
                id: 'law-lesson-2',
                moduleId: 'law-module-1',
                title: '২. PRB কী, কেন গুরুত্বপূর্ণ, পরীক্ষায় কীভাবে আসে',
                duration: '16:10',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
                isLocked: false,
                quizId: 'quiz-law-2',
                summary: 'পুলিশ রেগুলেশন, দায়িত্ব, শৃঙ্খলা, তদন্ত, রিপোর্ট ও মাঠপর্যায়ের কাজের সাথে PRB-এর সম্পর্ক।',
                resources: [
                  { name: 'PRB গুরুত্বপূর্ণ বিধির তালিকা', url: '#' }
                ]
              },
              {
                id: 'law-lesson-3',
                moduleId: 'law-module-1',
                title: '৩. MCQ ও লিখিত প্রশ্নের প্রস্তুতি কৌশল',
                duration: '14:45',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
                isLocked: false,
                quizId: 'quiz-law-3',
                summary: 'ভিডিও শেষে MCQ, মডিউল শেষে লিখিত উত্তর, রুব্রিক মার্কিং এবং ভুল থেকে শেখার পদ্ধতি।',
                resources: [
                  { name: 'নমুনা MCQ ও লিখিত প্রশ্ন', url: '#' }
                ]
              }
            ],
            writtenQuestion: {
              id: 'law-wq-1',
              moduleId: 'law-module-1',
              title: 'ফ্রি মডিউল অনুশীলন: PRB পড়ার রোডম্যাপ লিখুন',
              description: 'আপনার ভাষায় ৩০০-৫০০ শব্দে লিখুন—PRB কীভাবে পড়বেন, কোন বিধি আগে পড়বেন এবং MCQ/লিখিত পরীক্ষার জন্য কীভাবে নোট করবেন। ফ্রি প্রিভিউতে এটি দেখা যাবে; জমা দিতে পেইড এনরোলমেন্ট প্রয়োজন।',
              rubric: { codeQuality: 30, completeness: 40, bestPractices: 30 }
            }
          },
          {
            id: 'law-module-2',
            milestoneId: 'law-ms-1',
            title: 'Module 2: PRB গুরুত্বপূর্ণ বিধি—দায়িত্ব, শৃঙ্খলা ও রিপোর্ট',
            order: 2,
            isLocked: true,
            lessons: [
              {
                id: 'law-lesson-4',
                moduleId: 'law-module-2',
                title: '৪. PRB গুরুত্বপূর্ণ বিধি: ডিউটি, রিপোর্ট ও জবাবদিহিতা',
                duration: '22:20',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
                isLocked: true,
                quizId: 'quiz-law-4',
                summary: 'পুলিশের দৈনন্দিন কাজ, রিপোর্টিং এবং শৃঙ্খলা বিষয়ক বিধিগুলো পরীক্ষামুখীভাবে আলোচনা।',
                resources: [{ name: 'PRB Module 2 Notes', url: '#' }]
              }
            ],
            writtenQuestion: {
              id: 'law-wq-2',
              moduleId: 'law-module-2',
              title: 'PRB বিধি প্রয়োগ: সংক্ষিপ্ত লিখিত উত্তর',
              description: 'একটি মাঠপর্যায়ের ঘটনার আলোকে সংশ্লিষ্ট PRB বিধি উল্লেখ করে সংক্ষিপ্ত আইনগত বিশ্লেষণ লিখুন।',
              rubric: { codeQuality: 30, completeness: 40, bestPractices: 30 }
            }
          }
        ]
      },
      {
        id: 'law-ms-2',
        courseId: 'course-law-1',
        title: 'Milestone 2: CrPC, Penal Code ও Evidence Act',
        description: 'গ্রেপ্তার, তল্লাশি, জব্দ, অপরাধের উপাদান, সাক্ষ্যগ্রহণ ও তদন্তে আইনের প্রয়োগ।',
        order: 2,
        isLocked: true,
        modules: [
          {
            id: 'law-module-3',
            milestoneId: 'law-ms-2',
            title: 'Module 3: CrPC—গ্রেপ্তার, তল্লাশি ও তদন্ত',
            order: 1,
            isLocked: true,
            lessons: [
              {
                id: 'law-lesson-5',
                moduleId: 'law-module-3',
                title: '৫. CrPC basics: arrest, search, seizure roadmap',
                duration: '25:00',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
                isLocked: true,
                quizId: 'quiz-law-5',
                summary: 'CrPC এর মৌলিক ধারণা এবং তদন্তকর্মে প্রয়োগ।',
                resources: [{ name: 'CrPC checklist', url: '#' }]
              }
            ],
            writtenQuestion: {
              id: 'law-wq-3',
              moduleId: 'law-module-3',
              title: 'তল্লাশি ও জব্দ সংক্রান্ত কেস স্টাডি',
              description: 'একটি তল্লাশি/জব্দ ঘটনার আইনি বৈধতা বিশ্লেষণ করুন।',
              rubric: { codeQuality: 30, completeness: 40, bestPractices: 30 }
            }
          }
        ]
      }
    ],
    reviews: [
      { id: 'law-rev-1', studentName: 'রাকিব হাসান', rating: 5, comment: 'PRB আর CrPC আগে কঠিন লাগত, এখন ধারা ধরে বুঝতে পারছি।', date: 'May 10, 2026' },
      { id: 'law-rev-2', studentName: 'Nusrat Jahan', rating: 5, comment: 'ভিডিও শেষে MCQ আর লিখিত ফিডব্যাক পরীক্ষার প্রস্তুতিতে অনেক কাজে লাগে।', date: 'May 12, 2026' }
    ]
  },
  {
    id: 'course-bootcamp-1',
    title: 'Complete MERN Fullstack Web Development Bootcamp 2026',
    banglaTitle: 'কমপ্লিট মার্ন ফুলস্ট্যাক ওয়েব ডেভেলপমেন্ট বুটক্যাম্প ২০২৬',
    slug: 'complete-mern-bootcamp',
    mode: 'bootcamp',
    category: 'Web Development',
    instructor: mockTeachers[0],
    price: 6500,
    originalPrice: 12000,
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewCount: 3420,
    enrolledCount: 12450,
    level: 'All Levels',
    outcomes: [
      'Build 10+ industry-grade fullstack web applications from scratch',
      'Master React 19, Next.js 15, Node.js, Express, and MongoDB',
      'Learn state management with Zustand and Redux Toolkit',
      'Implement JWT, OAuth, and Role-based secure authentication',
      'Deploy applications to Vercel, AWS S3, and Cloudflare CDN',
      'Get job placement support, mock interviews, and resume reviews'
    ],
    requirements: [
      'Basic understanding of using a computer and browsing the web',
      'No prior programming experience required - we teach from zero!',
      'A reliable internet connection and minimum 4GB RAM laptop'
    ],
    certificateRule: 'Complete 100% of milestones, pass all video MCQs, and submit at least 3 final module written assignments with >75% score.',
    announcements: [
      {
        id: 'ann-1',
        title: '🚀 Milestone 3 Unlock Alert & Next Live Concept Session!',
        date: 'May 12, 2026',
        content: 'Congratulations on completing JavaScript fundamentals! Next Thursday at 9:00 PM BDT we will have our live conceptual support session on React state management and hooks.'
      },
      {
        id: 'ann-2',
        title: '💡 Assignment 2 Deadline Reminder',
        date: 'May 08, 2026',
        content: 'Please submit your E-commerce UI clone assignment before Sunday midnight. Our marking team is ready to provide rubric feedback.'
      }
    ],
    faqs: [
      { question: 'What is Bootcamp mode?', answer: 'Bootcamp mode provides structured milestone unlocks, strict assignment deadlines, live conceptual sessions, and dedicated mentor support just like Programming Hero.' },
      { question: 'Is video playback secure?', answer: 'Yes! All videos are encrypted with HLS & multi-DRM. Signed URLs expire automatically and dynamic watermarks prevent unauthorized piracy.' },
      { question: 'Can I pay with bKash or Nagad?', answer: 'Absolutely! We have direct integration with bKash, Nagad, Rocket, SSLCommerz, and international cards.' }
    ],
    milestones: [
      {
        id: 'ms-1',
        courseId: 'course-bootcamp-1',
        title: 'Milestone 1: Web Foundations & Advanced HTML5 / CSS3',
        description: 'Understand the mechanics of the internet, semantic HTML, modern flexbox, CSS Grid, and responsive web design.',
        order: 1,
        isLocked: false,
        modules: [
          {
            id: 'module-1',
            milestoneId: 'ms-1',
            title: 'Module 1: Deep Dive into Modern HTML5 & Accessibility',
            order: 1,
            isLocked: false,
            lessons: [
              {
                id: 'lesson-1',
                moduleId: 'module-1',
                title: '1. How the Internet & Browsers Actually Work under the hood',
                duration: '14:25',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                isLocked: false,
                quizId: 'quiz-1',
                summary: 'In this introductory lesson, we explore DNS lookups, TCP/IP handshakes, HTTP request cycles, and how browser rendering engines construct the DOM and CSSOM.',
                resources: [
                  { name: 'Lecture Slides (PDF)', url: '#' },
                  { name: 'MDN Web Docs - How Web Works', url: '#' }
                ]
              },
              {
                id: 'lesson-2',
                moduleId: 'module-1',
                title: '2. Semantic Elements & SEO Optimization Best Practices',
                duration: '18:40',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
                isLocked: false,
                quizId: 'quiz-2',
                summary: 'Learn why div soup is harmful and how semantic tags like article, section, aside, nav, and header improve screen reader accessibility and search engine ranking.',
                resources: [
                  { name: 'HTML5 Semantic Cheatsheet', url: '#' }
                ]
              },
              {
                id: 'lesson-3',
                moduleId: 'module-1',
                title: '3. Web Forms, Custom Validations & RegEx Patterns',
                duration: '22:15',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
                isLocked: false,
                quizId: 'quiz-3',
                summary: 'Master complex form controls, data binding, accessibility labels, and built-in HTML5 validation attributes alongside regex pattern constraints.',
                resources: [
                  { name: 'Form Validation Starter Code (ZIP)', url: '#' }
                ]
              }
            ],
            writtenQuestion: {
              id: 'wq-1',
              moduleId: 'module-1',
              title: 'Module 1 Final Written Assessment: Accessible Form Builder',
              description: 'Create a fully responsive, semantic multi-step checkout form with HTML5 and CSS3. Ensure proper labels, aria attributes, and validation messaging. Submit your live GitHub Pages or Vercel link along with code notes.',
              rubric: {
                codeQuality: 40,
                completeness: 35,
                bestPractices: 25
              }
            }
          },
          {
            id: 'module-2',
            milestoneId: 'ms-1',
            title: 'Module 2: Advanced CSS Grid, Flexbox & Tailwind CSS',
            order: 2,
            isLocked: false,
            lessons: [
              {
                id: 'lesson-4',
                moduleId: 'module-2',
                title: '1. Mastering Flexbox vs CSS Grid Architecture',
                duration: '25:10',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
                isLocked: false,
                summary: 'Detailed comparison of 1D vs 2D layout mechanisms. We construct an intricate dashboard layout using grid template areas.',
                resources: []
              },
              {
                id: 'lesson-5',
                moduleId: 'module-2',
                title: '2. Tailwind CSS v4 Configuration & Utility First Workflows',
                duration: '31:05',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
                isLocked: true,
                summary: 'Setting up Tailwind CSS, customizing theme tokens, responsive breakpoints, and creating reusable component classes.',
                resources: []
              }
            ],
            writtenQuestion: {
              id: 'wq-2',
              moduleId: 'module-2',
              title: 'Module 2 Final Assignment: Responsive SaaS Landing Page',
              description: 'Build a dark-themed SaaS landing page using Tailwind CSS with beautiful gradients, responsive grid pricing cards, and mobile hamburger navigation menu.',
              rubric: {
                codeQuality: 40,
                completeness: 30,
                bestPractices: 30
              }
            }
          }
        ]
      },
      {
        id: 'ms-2',
        courseId: 'course-bootcamp-1',
        title: 'Milestone 2: JavaScript Mastery & Modern ES6+ Architecture',
        description: 'Conquer asynchronous JavaScript, closures, event loop, promises, async/await, DOM manipulation, and API data fetching.',
        order: 2,
        isLocked: false,
        modules: [
          {
            id: 'module-3',
            milestoneId: 'ms-2',
            title: 'Module 3: Core JavaScript Mechanics & Memory Execution',
            order: 1,
            isLocked: false,
            lessons: [
              {
                id: 'lesson-6',
                moduleId: 'module-3',
                title: '1. Execution Context, Hoisting & The Scope Chain',
                duration: '19:50',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
                isLocked: false,
                summary: 'Discover how the V8 engine parses JavaScript, allocates memory in the heap and stack, and handles lexical scoping.',
                resources: []
              },
              {
                id: 'lesson-7',
                moduleId: 'module-3',
                title: '2. Asynchronous JS, Microtask Queue & Event Loop Architecture',
                duration: '28:15',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
                isLocked: true,
                summary: 'Demystifying the Event Loop, Web APIs, Macrotasks vs Microtasks, and preventing render-blocking operations.',
                resources: []
              }
            ]
          }
        ]
      },
      {
        id: 'ms-3',
        courseId: 'course-bootcamp-1',
        title: 'Milestone 3: React 19 & Next.js 15 Fullstack Ecosystem',
        description: 'Build lightning-fast server components, client interactivity, robust routing, and state management.',
        order: 3,
        isLocked: true,
        modules: [
          {
            id: 'module-4',
            milestoneId: 'ms-3',
            title: 'Module 4: React Server Components & Actions',
            order: 1,
            isLocked: true,
            lessons: [
              {
                id: 'lesson-8',
                moduleId: 'module-4',
                title: '1. Introduction to Next.js App Router & Server Components',
                duration: '24:00',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                isLocked: true,
                summary: 'Understanding server vs client boundaries, streaming SSR, and suspense.',
                resources: []
              }
            ]
          }
        ]
      }
    ],
    reviews: [
      {
        id: 'rev-bc-1',
        studentName: 'Shakib Al Hasan',
        rating: 5,
        comment: 'Programming Hero style milestone system kept me accountable every single day! Best investment for my career.',
        date: '2 days ago'
      },
      {
        id: 'rev-bc-2',
        studentName: 'Nadia Sultana',
        rating: 5,
        comment: 'The module written assignments and teacher feedback are so detailed. Highly recommend.',
        date: '4 days ago'
      }
    ]
  },
  {
    id: 'course-market-1',
    title: 'Mastering Next.js 15, AI Integration & PostgreSQL',
    banglaTitle: 'নেক্সট জেএস ১৫, এআই ইন্টিগ্রেশন এবং পোস্টগ্রেস মাস্টারক্লাস',
    slug: 'mastering-nextjs-ai',
    mode: 'marketplace',
    category: 'Fullstack Frameworks',
    instructor: mockTeachers[1],
    price: 3500,
    originalPrice: 7500,
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewCount: 940,
    enrolledCount: 4200,
    level: 'Intermediate',
    outcomes: [
      'Build fullstack production web apps with Next.js 15 App Router',
      'Integrate OpenAI & Gemini AI models for smart chat assistants',
      'Manage relational databases with PostgreSQL, Prisma ORM, and Supabase',
      'Implement secure Stripe webhooks and recurring subscriptions'
    ],
    requirements: [
      'Good foundational knowledge of React.js and modern JavaScript',
      'Familiarity with REST APIs and basic backend concepts'
    ],
    certificateRule: 'Watch all video modules and pass all multiple-choice quizzes.',
    announcements: [],
    faqs: [],
    milestones: [
      {
        id: 'ms-m1',
        courseId: 'course-market-1',
        title: 'Section 1: Next.js App Router Deep Dive',
        description: 'Server components, data fetching caching strategies, and layouts.',
        order: 1,
        isLocked: false,
        modules: [
          {
            id: 'module-m1',
            milestoneId: 'ms-m1',
            title: 'Module 1: Server Components vs Client Components',
            order: 1,
            isLocked: false,
            lessons: [
              {
                id: 'lesson-m1',
                moduleId: 'module-m1',
                title: '1. Architectural Differences & Rendering Lifecycle',
                duration: '16:40',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
                isLocked: false,
                summary: 'Deep dive into server boundaries.',
                resources: []
              }
            ]
          }
        ]
      }
    ],
    reviews: [
      {
        id: 'rev-1',
        studentName: 'Rakib Hasan',
        rating: 5,
        comment: 'This course is phenomenal! Anisul bhai explains Next.js caching and server actions better than any English documentation I have ever read.',
        date: '3 days ago'
      },
      {
        id: 'rev-2',
        studentName: 'Sadia Afrin',
        rating: 5,
        comment: 'Highly recommended for anyone wanting to build modern AI SaaS applications. Clear audio and HD video playback.',
        date: '1 week ago'
      }
    ]
  },
  {
    id: 'course-market-2',
    title: 'Advanced Python & Machine Learning Masterclass',
    banglaTitle: 'অ্যাডভান্সড পাইথন এবং মেশিন লার্নিং মাস্টারক্লাস',
    slug: 'python-machine-learning',
    mode: 'marketplace',
    category: 'Data Science & AI',
    instructor: mockTeachers[2],
    price: 4500,
    originalPrice: 9000,
    thumbnail: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?w=800&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewCount: 1520,
    enrolledCount: 8900,
    level: 'Advanced',
    outcomes: [
      'Master Data Wrangling with Pandas, NumPy, and Scikit-Learn',
      'Train Deep Learning neural networks with PyTorch and TensorFlow',
      'Deploy ML models as microservices using FastAPI and Docker'
    ],
    requirements: ['Basic Python programming skills'],
    certificateRule: 'Complete all video lectures and final project submission.',
    announcements: [],
    faqs: [],
    milestones: [],
    reviews: [
      {
        id: 'rev-py-1',
        studentName: 'Farhan S.',
        rating: 5,
        comment: 'Angela Yu is an incredible teacher. The machine learning examples are practical.',
        date: '2 weeks ago'
      }
    ]
  },
  {
    id: 'course-market-3',
    title: 'Figma UI/UX Design & Design Systems Bootcamp',
    banglaTitle: 'ফিগ্রা ইউআই/ইউএক্স ডিজাইন এবং ডিজাইন সিস্টেম বুটক্যাম্প',
    slug: 'figma-ui-ux-design',
    mode: 'marketplace',
    category: 'Design',
    instructor: mockTeachers[0],
    price: 2500,
    originalPrice: 5000,
    thumbnail: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewCount: 610,
    enrolledCount: 3100,
    level: 'Beginner',
    outcomes: [
      'Create high-fidelity interactive wireframes and prototypes in Figma',
      'Construct enterprise-level scalable Design Systems & Token libraries',
      'Collaborate with frontend developers seamlessly using Dev Mode'
    ],
    requirements: ['No design background needed'],
    certificateRule: 'Submit 2 portfolio designs for review.',
    announcements: [],
    faqs: [],
    milestones: [],
    reviews: []
  }
];

export const mockQuizzes = {
  'quiz-law-1': {
    id: 'quiz-law-1',
    lessonId: 'law-lesson-1',
    title: 'Quiz: আইন পড়ার পদ্ধতি',
    minPassPercentage: 70,
    questions: [
      {
        id: 'law-q1',
        question: 'ধারা/বিধি শেখার সবচেয়ে কার্যকর পদ্ধতি কোনটি?',
        type: 'single',
        options: [
          { id: 'law-o1', text: 'শুধু নম্বর মুখস্থ করা', isCorrect: false },
          { id: 'law-o2', text: 'উদ্দেশ্য, উপাদান, ব্যতিক্রম ও বাস্তব উদাহরণ মিলিয়ে শেখা', isCorrect: true },
          { id: 'law-o3', text: 'শুধু প্রশ্নব্যাংক পড়া', isCorrect: false }
        ],
        explanation: 'আইন বুঝে পড়লে MCQ ও লিখিত—দুই জায়গাতেই প্রয়োগ করা সহজ হয়।',
        points: 10
      },
      {
        id: 'law-q2',
        question: 'True or False: আইন পড়ার সময় বাস্তব কেস উদাহরণ ব্যবহার করলে মনে রাখা সহজ হয়।',
        type: 'true_false',
        options: [
          { id: 'law-o4', text: 'True', isCorrect: true },
          { id: 'law-o5', text: 'False', isCorrect: false }
        ],
        explanation: 'বাস্তব ঘটনা/কেসের সাথে মিলিয়ে পড়লে আইনের প্রয়োগ পরিষ্কার হয়।',
        points: 10
      }
    ]
  },
  'quiz-law-2': {
    id: 'quiz-law-2',
    lessonId: 'law-lesson-2',
    title: 'Quiz: PRB পরিচিতি',
    minPassPercentage: 70,
    questions: [
      {
        id: 'law-q3',
        question: 'PRB প্রধানত কোন ক্ষেত্রের জন্য গুরুত্বপূর্ণ?',
        type: 'single',
        options: [
          { id: 'law-o6', text: 'পুলিশের দায়িত্ব, শৃঙ্খলা, প্রশাসন ও মাঠপর্যায়ের কাজ', isCorrect: true },
          { id: 'law-o7', text: 'শুধু দেওয়ানি মামলা', isCorrect: false },
          { id: 'law-o8', text: 'শুধু আয়কর আইন', isCorrect: false }
        ],
        explanation: 'PRB পুলিশি দায়িত্ব, শৃঙ্খলা, রিপোর্টিং ও বিভিন্ন কার্যপ্রণালী বোঝার জন্য গুরুত্বপূর্ণ।',
        points: 10
      }
    ]
  },
  'quiz-law-3': {
    id: 'quiz-law-3',
    lessonId: 'law-lesson-3',
    title: 'Quiz: MCQ ও লিখিত প্রস্তুতি',
    minPassPercentage: 70,
    questions: [
      {
        id: 'law-q4',
        question: 'ভিডিওভিত্তিক MCQ-এর মূল উদ্দেশ্য কী?',
        type: 'single',
        options: [
          { id: 'law-o9', text: 'শিক্ষার্থী ভিডিও বুঝেছে কি না যাচাই করা', isCorrect: true },
          { id: 'law-o10', text: 'শুধু সময় কাটানো', isCorrect: false },
          { id: 'law-o11', text: 'পেমেন্ট নেওয়া', isCorrect: false }
        ],
        explanation: 'MCQ হচ্ছে lesson gate; বুঝে এগোনোর জন্য এটি ব্যবহার করা হয়।',
        points: 10
      }
    ]
  },
  'quiz-1': {
    id: 'quiz-1',
    lessonId: 'lesson-1',
    title: 'Quiz 1: Internet & Browser Fundamentals',
    minPassPercentage: 70,
    questions: [
      {
        id: 'q1',
        question: 'What is the primary function of a DNS (Domain Name System)?',
        type: 'single',
        options: [
          { id: 'o1', text: 'To render HTML and CSS into visual pixels', isCorrect: false },
          { id: 'o2', text: 'To translate human-readable domain names (e.g., learnhub.com) into IP addresses', isCorrect: true },
          { id: 'o3', text: 'To encrypt video streams using HLS protocols', isCorrect: false },
          { id: 'o4', text: 'To store browser cookies and local storage tokens', isCorrect: false }
        ],
        explanation: 'DNS acts as the phonebook of the internet. Humans access information online through domain names like learnhub.com. Web browsers interact through Internet Protocol (IP) addresses.',
        points: 10
      },
      {
        id: 'q2',
        question: 'Which of the following represents the correct sequence in browser rendering?',
        type: 'single',
        options: [
          { id: 'o1', text: 'Paint -> Render Tree -> DOM -> Layout', isCorrect: false },
          { id: 'o2', text: 'DOM + CSSOM -> Render Tree -> Layout -> Paint', isCorrect: true },
          { id: 'o3', text: 'JavaScript Execution -> Paint -> DOM construction', isCorrect: false }
        ],
        explanation: 'The browser builds the DOM from HTML and the CSSOM from CSS. It combines them into a Render Tree, computes the geometry in the Layout stage, and finally Paints pixels to the screen.',
        points: 10
      },
      {
        id: 'q3',
        question: 'Select all valid HTTP status codes representing successful client requests:',
        type: 'multiple',
        options: [
          { id: 'o1', text: '200 OK', isCorrect: true },
          { id: 'o2', text: '201 Created', isCorrect: true },
          { id: 'o3', text: '404 Not Found', isCorrect: false },
          { id: 'o4', text: '500 Internal Server Error', isCorrect: false }
        ],
        explanation: '2xx status codes indicate that the client request was successfully received, understood, and accepted. 4xx codes indicate client error, and 5xx indicate server errors.',
        points: 10
      },
      {
        id: 'q4',
        question: 'What will be the output of the following JavaScript code?',
        type: 'code',
        codeSnippet: `console.log(typeof null);\nconsole.log(0 == false);`,
        options: [
          { id: 'o1', text: '"null", false', isCorrect: false },
          { id: 'o2', text: '"object", true', isCorrect: true },
          { id: 'o3', text: '"undefined", true', isCorrect: false },
          { id: 'o4', text: '"object", false', isCorrect: false }
        ],
        explanation: 'In JavaScript, typeof null is notoriously known to return "object" due to a legacy bug in the original implementation. The abstract equality operator (==) performs type coercion, making 0 == false return true.',
        points: 10
      },
      {
        id: 'q5',
        question: 'True or False: The DOM (Document Object Model) is exactly identical to the raw HTML source code.',
        type: 'true_false',
        options: [
          { id: 'o1', text: 'True', isCorrect: false },
          { id: 'o2', text: 'False', isCorrect: true }
        ],
        explanation: 'False. The DOM is the browser\'s internal live memory representation of the document. JavaScript can modify the DOM dynamically, whereas the original HTML source code remains static.',
        points: 10
      }
    ]
  }
};

export const mockSubmissions: Submission[] = [
  {
    id: 'sub-1',
    studentId: 'stu-101',
    studentName: 'Tanvir Ahmed',
    studentAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    courseId: 'course-bootcamp-1',
    moduleId: 'module-1',
    writtenQuestionId: 'wq-1',
    submittedAt: '2026-05-01T14:32:00Z',
    textAnswer: 'I have created a fully semantic multi-step checkout form using HTML5 fieldset and legend tags, proper WAI-ARIA roles, and custom CSS validation styles. Live link attached.',
    githubUrl: 'https://github.com/tanvirdev/accessible-checkout-form',
    liveUrl: 'https://accessible-checkout-form-tanvir.vercel.app',
    status: 'graded',
    score: 92,
    rubricScores: {
      codeQuality: 38,
      completeness: 32,
      bestPractices: 22
    },
    teacherFeedback: 'Excellent work Tanvir! Your use of semantic HTML and custom CSS validation selectors is spot on. However, remember to include proper aria-describedby attributes for error message spans.'
  },
  {
    id: 'sub-2',
    studentId: 'stu-102',
    studentName: 'Nusrat Jahan',
    studentAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    courseId: 'course-bootcamp-1',
    moduleId: 'module-1',
    writtenQuestionId: 'wq-1',
    submittedAt: '2026-05-03T10:15:00Z',
    textAnswer: 'Here is my submission for the Module 1 final project. I used pure HTML5 and Tailwind CSS.',
    githubUrl: 'https://github.com/nusratj/html5-form-project',
    liveUrl: 'https://nusratj-form.netlify.app',
    status: 'pending'
  },
  {
    id: 'sub-3',
    studentId: 'stu-103',
    studentName: 'Mehedi Hasan',
    studentAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    courseId: 'course-bootcamp-1',
    moduleId: 'module-2',
    writtenQuestionId: 'wq-2',
    submittedAt: '2026-05-04T18:45:00Z',
    textAnswer: 'Built the SaaS landing page with dark mode toggle and beautiful Tailwind gradients.',
    githubUrl: 'https://github.com/mehedih/saas-tailwind-landing',
    liveUrl: 'https://saas-landing-mehedi.vercel.app',
    status: 'pending'
  }
];

export const mockSecurityLogs: SecurityLog[] = [
  {
    id: 'sec-1',
    timestamp: '2 mins ago',
    studentName: 'Tanvir Ahmed',
    studentEmail: 'tanvir.dev@gmail.com',
    courseTitle: 'Complete MERN Bootcamp',
    lessonTitle: '1. How the Internet Works',
    event: 'DRM_VERIFIED',
    ipAddress: '103.142.188.42',
    device: 'macOS - Chrome 124',
    severity: 'info'
  },
  {
    id: 'sec-2',
    timestamp: '15 mins ago',
    studentName: 'Ariful Islam',
    studentEmail: 'arif.bd@gmail.com',
    courseTitle: 'Mastering Next.js 15',
    lessonTitle: 'Architectural Differences',
    event: 'DEV_TOOLS_DETECTED',
    ipAddress: '180.234.12.98',
    device: 'Windows 11 - Edge',
    severity: 'warning'
  },
  {
    id: 'sec-3',
    timestamp: '1 hour ago',
    studentName: 'Unauthorized User (Simulated)',
    studentEmail: 'pirate@blackhat.net',
    courseTitle: 'Complete MERN Bootcamp',
    lessonTitle: '2. Semantic Elements',
    event: 'TOKEN_EXPIRED',
    ipAddress: '45.132.88.19',
    device: 'Linux - Firefox',
    severity: 'danger'
  },
  {
    id: 'sec-4',
    timestamp: '3 hours ago',
    studentName: 'Kamrul Hasan',
    studentEmail: 'kamrul@yahoo.com',
    courseTitle: 'Advanced Python',
    lessonTitle: '1. Pandas Deep Dive',
    event: 'SCREEN_RECORD_ATTEMPT',
    ipAddress: '103.58.120.44',
    device: 'macOS - Safari',
    severity: 'danger'
  },
  {
    id: 'sec-5',
    timestamp: '5 hours ago',
    studentName: 'Shakil Ahmed',
    studentEmail: 'shakil.coder@gmail.com',
    courseTitle: 'Figma UI/UX Design',
    lessonTitle: '1. Auto Layout Secrets',
    event: 'RIGHT_CLICK_BLOCKED',
    ipAddress: '103.25.76.21',
    device: 'Windows 10 - Chrome',
    severity: 'warning'
  }
];

export const mockStudioAssets: RecordedAsset[] = [
  {
    id: 'rec-1',
    title: 'React 19 Hooks Masterclass - Raw Capture',
    createdAt: 'May 04, 2026',
    duration: '14:20',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    status: 'ready',
    thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98aedd04e11?w=400&auto=format&fit=crop&q=80',
    subtitlesGenerated: true
  },
  {
    id: 'rec-2',
    title: 'Zustand vs Redux Toolkit Explanation',
    createdAt: 'May 02, 2026',
    duration: '22:15',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    status: 'editing',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&auto=format&fit=crop&q=80',
    subtitlesGenerated: false
  }
];
