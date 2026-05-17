import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BellRing,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Copy,
  FileSearch,
  FileText,
  Film,
  Gauge,
  Image as ImageIcon,
  Languages,
  Lightbulb,
  MessageSquareText,
  PlayCircle,
  RefreshCw,
  Route,
  ScanSearch,
  ShieldAlert,
  Sparkles,
  UploadCloud,
  Wand2,
} from 'lucide-react';

type AgentRole = 'teacher' | 'admin';
type AgentScope = 'teacher' | 'admin' | 'both';
type OutputFormat = 'draft' | 'json' | 'checklist' | 'table';
type Difficulty = 'beginner' | 'standard' | 'advanced' | 'exam';

type AgentId =
  | 'course-architect'
  | 'script-writer'
  | 'pdf-to-mcq'
  | 'question-bank'
  | 'legal-citation'
  | 'assignment-feedback'
  | 'video-maker'
  | 'video-editor'
  | 'subtitle-translator'
  | 'image-maker'
  | 'prompt-coach'
  | 'admin-recommender'
  | 'fraud-copyright'
  | 'content-approval'
  | 'pricing-growth'
  | 'support-agent'
  | 'notification-maker';

interface AIAgent {
  id: AgentId;
  title: string;
  banglaTitle: string;
  description: string;
  icon: React.ReactNode;
  role: AgentScope;
  color: string;
  category: 'Content' | 'Assessment' | 'Media' | 'Admin' | 'Growth' | 'Support';
  pipeline: string[];
}

interface AgentJob {
  id: string;
  agent: string;
  status: 'Ready' | 'Review' | 'Queued' | 'Alert';
  title: string;
  note: string;
  priority: 'Low' | 'Medium' | 'High';
}

const agents: AIAgent[] = [
  {
    id: 'course-architect',
    title: 'Course Architect',
    banglaTitle: 'কোর্স আর্কিটেক্ট এজেন্ট',
    description: 'আইন/স্কুল বই/অন্যান্য বিষয়কে course → milestone → module → lesson → quiz → assignment হিসেবে সাজায়।',
    icon: <Route className="w-5 h-5" />,
    role: 'teacher',
    color: 'from-cyan-600 to-blue-600',
    category: 'Content',
    pipeline: ['Course goal', 'Syllabus map', 'Free preview policy', 'Unlock rules', 'Certificate criteria'],
  },
  {
    id: 'script-writer',
    title: 'Video Script Writer',
    banglaTitle: 'ভিডিও স্ক্রিপ্ট রাইটার',
    description: 'টপিক থেকে hook, explanation, example, case study, recap এবং CTA সহ lesson script তৈরি করে।',
    icon: <MessageSquareText className="w-5 h-5" />,
    role: 'teacher',
    color: 'from-purple-600 to-pink-600',
    category: 'Content',
    pipeline: ['Learning outcome', 'Hook', 'Concept', 'Case example', 'Recap', 'CTA'],
  },
  {
    id: 'pdf-to-mcq',
    title: 'PDF to MCQ',
    banglaTitle: 'PDF থেকে MCQ',
    description: 'আপলোড/পেস্ট করা PDF text থেকে MCQ, answer key, explanation, difficulty ও exam bank তৈরি করে।',
    icon: <FileText className="w-5 h-5" />,
    role: 'teacher',
    color: 'from-sky-600 to-cyan-500',
    category: 'Assessment',
    pipeline: ['Extract text', 'Chunk by heading', 'Generate questions', 'Answer key', 'Review duplicates'],
  },
  {
    id: 'question-bank',
    title: 'Question Bank Builder',
    banglaTitle: 'প্রশ্ন ব্যাংক বিল্ডার',
    description: 'ভিডিও শেষে MCQ, মডিউল শেষে লিখিত প্রশ্ন, রুব্রিক, model answer ও viva প্রশ্ন সাজায়।',
    icon: <ClipboardList className="w-5 h-5" />,
    role: 'teacher',
    color: 'from-emerald-600 to-teal-500',
    category: 'Assessment',
    pipeline: ['MCQ', 'Written', 'Rubric', 'Model answer', 'Viva'],
  },
  {
    id: 'legal-citation',
    title: 'Legal Citation Verifier',
    banglaTitle: 'আইন/ধারা যাচাই এজেন্ট',
    description: 'আইন শিক্ষা কনটেন্টে ধারা/বিধি, case reference, outdated law ও citation gap চেক করার review checklist দেয়।',
    icon: <FileSearch className="w-5 h-5" />,
    role: 'teacher',
    color: 'from-amber-700 to-yellow-500',
    category: 'Content',
    pipeline: ['Find cited laws', 'Flag uncertain sections', 'Suggest source note', 'Teacher review required'],
  },
  {
    id: 'assignment-feedback',
    title: 'Assignment Feedback Assistant',
    banglaTitle: 'লিখিত উত্তর ফিডব্যাক এজেন্ট',
    description: 'শিক্ষকের জন্য rubric-based marking draft, ভুল ধরার checklist এবং improvement comment তৈরি করে।',
    icon: <ClipboardCheck className="w-5 h-5" />,
    role: 'teacher',
    color: 'from-green-600 to-emerald-500',
    category: 'Assessment',
    pipeline: ['Read answer', 'Rubric score draft', 'Mistake list', 'Resubmit advice'],
  },
  {
    id: 'video-maker',
    title: 'Video Creation Planner',
    banglaTitle: 'ভিডিও তৈরির প্ল্যানার',
    description: 'স্ক্রিপ্ট থেকে scene plan, slide outline, voice-over, B-roll, image prompt ও recording checklist দেয়।',
    icon: <PlayCircle className="w-5 h-5" />,
    role: 'teacher',
    color: 'from-amber-600 to-orange-500',
    category: 'Media',
    pipeline: ['Scene list', 'Slide outline', 'Voice-over', 'B-roll', 'Recording setup'],
  },
  {
    id: 'video-editor',
    title: 'Video Edit Assistant',
    banglaTitle: 'ভিডিও এডিট সহকারী',
    description: 'কোথায় cut, trim, blur, caption, lower-third, chapter marker ও recap card বসবে তা সাজায়।',
    icon: <Film className="w-5 h-5" />,
    role: 'teacher',
    color: 'from-fuchsia-600 to-violet-600',
    category: 'Media',
    pipeline: ['Detect pause', 'Trim plan', 'Caption', 'Blur', 'Export HLS master'],
  },
  {
    id: 'subtitle-translator',
    title: 'Subtitle & Translation Agent',
    banglaTitle: 'সাবটাইটেল/অনুবাদ এজেন্ট',
    description: 'বাংলা subtitle draft, English summary, chapter title ও accessibility transcript তৈরি করে।',
    icon: <Languages className="w-5 h-5" />,
    role: 'teacher',
    color: 'from-blue-700 to-indigo-500',
    category: 'Media',
    pipeline: ['Transcript', 'Subtitle blocks', 'Chapter split', 'Translation', 'Proofread'],
  },
  {
    id: 'image-maker',
    title: 'Image Prompt Maker',
    banglaTitle: 'ইমেজ প্রম্পট মেকার',
    description: 'আইন, ইতিহাস, বিজ্ঞান, পাঠ্যবই বা কোর্স thumbnail-এর জন্য image generation prompt বানায়।',
    icon: <ImageIcon className="w-5 h-5" />,
    role: 'teacher',
    color: 'from-indigo-600 to-blue-600',
    category: 'Media',
    pipeline: ['Thumbnail prompt', 'Slide visual', 'Icon prompt', 'Safety constraints'],
  },
  {
    id: 'prompt-coach',
    title: 'AI Prompt Coach',
    banglaTitle: 'AI Prompt শেখানোর এজেন্ট',
    description: 'শিক্ষক/এডমিনকে ভালো prompt formula, input checklist ও output validation শেখায়।',
    icon: <Lightbulb className="w-5 h-5" />,
    role: 'both',
    color: 'from-lime-600 to-emerald-600',
    category: 'Support',
    pipeline: ['Role', 'Source', 'Task', 'Format', 'Quality check'],
  },
  {
    id: 'admin-recommender',
    title: 'Admin Recommendation Agent',
    banglaTitle: 'এডমিন রিকমেন্ডেশন এজেন্ট',
    description: 'কোর্স approval, teacher performance, pending marking, low completion, payment issue ও content gap recommend করে।',
    icon: <ScanSearch className="w-5 h-5" />,
    role: 'admin',
    color: 'from-rose-600 to-red-600',
    category: 'Admin',
    pipeline: ['Collect metrics', 'Risk rank', 'Recommend action', 'Notify owner'],
  },
  {
    id: 'fraud-copyright',
    title: 'Fraud & Copyright Watchdog',
    banglaTitle: 'ফ্রড ও কপিরাইট এলার্ট',
    description: 'একই ডিভাইস/IP, suspicious payment, leaked video, copied PDF/script ও copyright risk alert করে।',
    icon: <ShieldAlert className="w-5 h-5" />,
    role: 'admin',
    color: 'from-red-700 to-amber-600',
    category: 'Admin',
    pipeline: ['Risk signal', 'Score', 'Evidence', 'Action', 'Audit log'],
  },
  {
    id: 'content-approval',
    title: 'Course Approval Reviewer',
    banglaTitle: 'কোর্স অনুমোদন রিভিউ এজেন্ট',
    description: 'নতুন কোর্স publish করার আগে thumbnail, syllabus, free preview, copyright, quiz quality ও certificate rule চেক করে।',
    icon: <CheckCircle2 className="w-5 h-5" />,
    role: 'admin',
    color: 'from-teal-700 to-emerald-500',
    category: 'Admin',
    pipeline: ['Syllabus check', 'Preview check', 'Copyright review', 'Quiz review', 'Approve/changes'],
  },
  {
    id: 'pricing-growth',
    title: 'Pricing & Growth Agent',
    banglaTitle: 'প্রাইসিং/গ্রোথ এজেন্ট',
    description: 'ফ্রি প্রিভিউ, coupon, bundle, payment reminder, conversion rate ও revenue optimisation suggest করে।',
    icon: <BarChart3 className="w-5 h-5" />,
    role: 'admin',
    color: 'from-violet-700 to-purple-500',
    category: 'Growth',
    pipeline: ['Funnel', 'Pricing', 'Coupon', 'Reminder', 'Revenue forecast'],
  },
  {
    id: 'support-agent',
    title: 'Support Triage Agent',
    banglaTitle: 'সাপোর্ট ট্রায়েজ এজেন্ট',
    description: 'পেমেন্ট সমস্যা, ভিডিও চলছে না, অ্যাসাইনমেন্ট জমা হচ্ছে না—এসব ticket classify ও reply draft করে।',
    icon: <Gauge className="w-5 h-5" />,
    role: 'admin',
    color: 'from-slate-600 to-zinc-500',
    category: 'Support',
    pipeline: ['Classify ticket', 'Urgency', 'Reply draft', 'Escalate'],
  },
  {
    id: 'notification-maker',
    title: 'Notification Writer',
    banglaTitle: 'নোটিফিকেশন রাইটার',
    description: 'SMS, email, push notification, course reminder, payment reminder ও assignment deadline message লেখে।',
    icon: <BellRing className="w-5 h-5" />,
    role: 'both',
    color: 'from-blue-600 to-violet-600',
    category: 'Support',
    pipeline: ['Audience', 'Message', 'CTA', 'Channel', 'Schedule'],
  },
];

const samplePdfText = `পুলিশ রেগুলেশন অব বেঙ্গল বা PRB পুলিশ প্রশাসন, শৃঙ্খলা, তদন্ত, রিপোর্ট, ডিউটি এবং জবাবদিহিতার গুরুত্বপূর্ণ বিধিমালা। পরীক্ষায় বিধির উদ্দেশ্য, দায়িত্ব, প্রক্রিয়া ও বাস্তব প্রয়োগ থেকে প্রশ্ন আসে। আইন শিক্ষা কোর্সে প্রথম মডিউল ফ্রি দেখা যাবে, এরপর পেইড এনরোলমেন্ট প্রয়োজন।`;

const asJson = (value: unknown) => JSON.stringify(value, null, 2);

const makeOutput = (
  agentId: AgentId,
  topic: string,
  sourceText: string,
  difficulty: Difficulty,
  outputFormat: OutputFormat,
  count: number
) => {
  const cleanTopic = topic.trim() || 'PRB গুরুত্বপূর্ণ বিধি ও পুলিশ দায়িত্ব';
  const source = sourceText.trim() || samplePdfText;
  const sourceSummary = `${source.slice(0, 320)}${source.length > 320 ? '...' : ''}`;

  const resultMap: Record<AgentId, string> = {
    'course-architect': `Course Blueprint: ${cleanTopic}\n\nAudience: আইন পরীক্ষা/পুলিশ পদোন্নতি/সাধারণ আইন শিক্ষার্থী\nLevel: ${difficulty}\nFree Preview Policy:\n- Module 1 ফ্রি\n- Lesson 1-3 unlocked\n- MCQ free allowed\n- Written assignment submit + teacher marking paid only\n\nMilestone Plan:\n1. Foundation: আইন পড়ার নিয়ম, ধারা/বিধি বোঝা, নোট পদ্ধতি\n2. Core Law: PRB, CrPC, Penal Code, Evidence Act\n3. Practice: MCQ bank, written answer, case study\n4. Final Project: বাস্তব ঘটনা বিশ্লেষণ + certificate\n\nModule Template:\n- 3-5 lessons\n- প্রতিটি lesson শেষে ${count}টি MCQ\n- Module শেষে ১টি লিখিত প্রশ্ন\n- Rubric: legal accuracy 35, practical application 25, structure 20, conclusion 20\n\nCreator Checklist:\n- Free preview note visible\n- Payment unlock button after free content\n- Certificate rule defined\n- Copyright-safe PDF/source declaration`,
    'script-writer': `ভিডিও স্ক্রিপ্ট: ${cleanTopic}\n\nHook:\nআজ আমরা ${cleanTopic} এমনভাবে শিখব যাতে শুধু মুখস্থ নয়, বাস্তব ঘটনায় প্রয়োগ করতে পারেন।\n\nLearning Outcomes:\n1. মূল ধারণা বুঝবেন\n2. পরীক্ষায় কীভাবে প্রশ্ন আসে জানবেন\n3. বাস্তব উদাহরণে প্রয়োগ করবেন\n\nMain Explanation:\nপ্রথমে সংজ্ঞা, তারপর উপাদান, ব্যতিক্রম, পরীক্ষা-ফোকাস পয়েন্ট এবং ছোট case study ব্যাখ্যা করুন।\n\nTeacher Dialogue:\n“এই বিধি/ধারা পড়ার সময় তিনটি প্রশ্ন করবেন—কেন করা হয়েছে, কার দায়িত্ব, লঙ্ঘন হলে ফল কী?”\n\nClass Example:\nএকজন তদন্তকারী কর্মকর্তা রিপোর্ট তৈরি করছেন—এই পরিস্থিতিতে সংশ্লিষ্ট বিধি/ধারা কীভাবে প্রযোজ্য হবে তা দেখান।\n\nMCQ Bridge:\nভিডিও শেষে ${count}টি MCQ থাকবে। ভুল হলে explanation পড়ে আবার চেষ্টা করুন।\n\nCTA:\nফ্রি মডিউল দেখে কোর্সের মান যাচাই করুন; পূর্ণ কোর্সে লিখিত ফিডব্যাক ও সার্টিফিকেট পাবেন।`,
    'pdf-to-mcq': `PDF/Text থেকে MCQ Set\n\nSource Summary:\n${sourceSummary}\n\n${Array.from({ length: Math.max(3, Math.min(count, 10)) }, (_, index) => `${index + 1}) PRB/আইন শেখার ক্ষেত্রে কোন বিষয়টি সবচেয়ে গুরুত্বপূর্ণ?\nA. শুধু মুখস্থ করা\nB. উদ্দেশ্য, দায়িত্ব, প্রক্রিয়া ও বাস্তব প্রয়োগ বোঝা\nC. শুধু ভিডিও দেখা\nD. প্রশ্ন না দেওয়া\nAnswer: B\nDifficulty: ${difficulty}\nExplanation: আইন/বিধির অর্থ, উদ্দেশ্য ও বাস্তব প্রয়োগ বুঝলে MCQ ও লিখিত দুই পরীক্ষায় ভালো করা যায়।`).join('\n\n')}\n\nQuality Gate:\n- একই উত্তর বারবার যেন না আসে\n- source text-এর বাইরে নিশ্চিত দাবি করা যাবে না\n- শিক্ষক final review করবেন`,
    'question-bank': `Question Bank: ${cleanTopic}\n\nVideo-end MCQ:\n- Easy: সংজ্ঞা/উদ্দেশ্য ভিত্তিক ${Math.ceil(count / 3)}টি\n- Medium: বিধি/ধারা মিলিয়ে ${Math.ceil(count / 3)}টি\n- Hard: কেস স্টাডি ভিত্তিক ${Math.floor(count / 3)}টি\n\nWritten Question:\n“${cleanTopic} বিষয়ে একটি বাস্তব ঘটনার আলোকে সংশ্লিষ্ট ধারা/বিধি উল্লেখ করে ৪০০-৬০০ শব্দে বিশ্লেষণ লিখুন।”\n\nRubric / 100:\n- আইনগত সঠিকতা: 35\n- বাস্তব প্রয়োগ: 25\n- কাঠামো ও ভাষা: 20\n- যুক্তি/উপসংহার: 20\n\nViva Questions:\n1. বিধির উদ্দেশ্য কী?\n2. মাঠ পর্যায়ে প্রয়োগের উদাহরণ দিন।\n3. ভুল প্রয়োগ হলে কী সমস্যা হতে পারে?`,
    'legal-citation': `Legal Citation Review: ${cleanTopic}\n\nDetected Source Summary:\n${sourceSummary}\n\nReview Flags:\n- ধারা/বিধি নম্বর থাকলে official source দিয়ে মিলিয়ে দেখুন\n- PRB/CrPC/Penal Code/Evidence Act-এর current amendment status teacher review required\n- scanned PDF বা বই থেকে সরাসরি দীর্ঘ অংশ copy করা যাবে না\n- কোর্সে “শিক্ষামূলক ব্যাখ্যা, official legal advice নয়” disclaimer রাখুন\n\nTeacher Action:\n1. প্রতিটি lesson summary-তে source note দিন\n2. MCQ explanation নিজের ভাষায় লিখুন\n3. copyrighted বই/guide থেকে verbatim content এড়িয়ে চলুন\n4. Admin approval-এর আগে citation checklist complete করুন`,
    'assignment-feedback': `Assignment Feedback Draft: ${cleanTopic}\n\nSuggested Score: 82/100\nRubric:\n- আইনগত সঠিকতা: 30/35\n- বাস্তব প্রয়োগ: 20/25\n- কাঠামো: 17/20\n- উপসংহার: 15/20\n\nFeedback:\nআপনার উত্তরে মূল ধারণা ভালোভাবে এসেছে। তবে সংশ্লিষ্ট ধারা/বিধির উদ্দেশ্য এবং বাস্তব ঘটনার সাথে সরাসরি সংযোগ আরও স্পষ্ট করা দরকার।\n\nImprovement Tasks:\n1. ঘটনা সংক্ষেপ ৩-৪ লাইনে লিখুন\n2. প্রযোজ্য আইন আলাদা heading দিন\n3. সিদ্ধান্ত অংশে “কেন” ব্যাখ্যা করুন\n\nResubmit: Optional`,
    'video-maker': `Video Production Plan: ${cleanTopic}\n\nDuration: 8-12 minutes\nScene 1: Title card + learning outcomes\nScene 2: Teacher face-cam intro\nScene 3: Slide: definition and core concept\nScene 4: Whiteboard: ধারা/বিধি ভাঙার পদ্ধতি\nScene 5: Case study animation/image\nScene 6: MCQ preview\nScene 7: Recap + assignment instruction\n\nRecording Setup:\n- 1080p camera/screen\n- Clear mic\n- Legal terms on slide\n- Dynamic watermark safe area keep blank\n\nSlide Prompt:\n“Create a clean Bangla legal education slide about ${cleanTopic}, dark navy background, law book, police report icon, simple bullet points.”`,
    'video-editor': `Video Edit Checklist: ${cleanTopic}\n\n0:00-0:12 → Hook রাখুন, dead air cut করুন\n0:12-0:30 → Title + chapter marker\n1:00-3:00 → key terms-এর জন্য lower-third captions\n3:00-5:00 → case study অংশে zoom-in + highlight\n5:00-7:00 → ভুল উচ্চারণ/লম্বা pause trim\nশেষ ৩০ sec → recap card + “MCQ দিন” CTA\n\nEnhancement:\n- Auto subtitle: Bangla\n- Noise reduction: medium\n- Watermark: LearnHub + user identity layer safe area\n- Export: 1080p master → HLS adaptive bitrate`,
    'subtitle-translator': `Subtitle/Transcript Plan: ${cleanTopic}\n\nBangla Subtitle Sample:\n[00:00:01] আজ আমরা ${cleanTopic} সহজ ভাষায় বুঝব।\n[00:00:07] প্রথমে বিষয়টির উদ্দেশ্য, তারপর বাস্তব প্রয়োগ দেখব।\n[00:00:15] ভিডিও শেষে MCQ দিয়ে নিজের প্রস্তুতি যাচাই করবেন।\n\nEnglish Summary:\nThis lesson explains ${cleanTopic} with practical examples, exam-focused MCQs, and a written assignment path.\n\nAccessibility Checklist:\n- 2-line subtitle max\n- legal terms keep consistent\n- chapter titles generated\n- downloadable transcript for paid learners`,
    'image-maker': `Image Generation Prompts\n\nCourse Thumbnail Prompt:\n“Bangladeshi legal education course thumbnail, law books, police regulation document, courtroom ambience, professional instructor silhouette, clean modern LMS style, Bangla title space, high contrast, 16:9, no real person.”\n\nLesson Illustration Prompt:\n“A Bangladeshi police officer reviewing a legal report with PRB rule book on desk, educational vector style, clear lighting, no real person, 16:9.”\n\nSlide Background Prompt:\n“Minimal dark blue legal study background, gavel, notebook, subtle Bangladesh map outline, clean space for Bangla text.”`,
    'prompt-coach': `ভালো AI Prompt লেখার নিয়ম\n\nFormula:\nRole + Topic + Source + Output Format + Level + Language + Constraints\n\nExample Prompt:\n“আপনি একজন বাংলাদেশ আইন শিক্ষক। নিচের PDF text থেকে PRB বিষয়ক ${count}টি MCQ বানান। প্রতিটি প্রশ্নে ৪টি option, correct answer, explanation, difficulty এবং কোন ধারণা থেকে প্রশ্ন হয়েছে তা দিন। ভাষা সহজ বাংলা হবে। Copyrighted text হুবহু কপি করবেন না।”\n\nআরও ভালো Output পেতে দিন:\n- কোর্সের লেভেল\n- শিক্ষার্থীর ধরন\n- কতটি প্রশ্ন চাই\n- MCQ নাকি লিখিত\n- answer key দরকার কিনা\n- plagiarism/copyright avoid করার নির্দেশ`,
    'admin-recommender': `Admin Recommendations\n\nPriority 1: Law course-এর Module 2 locked হলেও preview note স্পষ্ট করুন, যাতে free-to-paid conversion বাড়ে।\nPriority 2: ১৪ দিনের বেশি pending written submissions থাকলে teacher reminder পাঠান।\nPriority 3: যেসব ভিডিওতে completion < 45%, সেখানে shorter recap video বা MCQ explanation যোগ করুন।\nPriority 4: Refund request বেশি হলে payment page-এ course outcome ও free preview বাড়ান।\nPriority 5: স্কুল পাঠ্যবই category-র জন্য class-wise taxonomy তৈরি করুন: Class, Subject, Chapter, Lesson, Quiz.\n\nAuto Actions:\n- ১২টি pending marking reminder queued\n- ৩টি low-completion lesson flagged\n- ১টি payment drop-off campaign suggested`,
    'fraud-copyright': `Fraud/Copyright Alert Simulation\n\nHigh Risk Signals:\n- একই account ৩টি device থেকে ১০ মিনিটের মধ্যে login করেছে\n- ২টি failed payment এর পর manual unlock চেষ্টা হয়েছে\n- Telegram/FB link-এ course video keyword পাওয়া গেছে\n\nCopyright Risk:\n- Uploaded PDF-এ scanned textbook/guide content থাকতে পারে\n- Teacher video script অন্য site থেকে copy হলে originality score কমে যাবে\n\nRecommended Actions:\n1. Device session freeze\n2. Admin review queue তৈরি\n3. Teacher-কে copyright-safe rewrite suggestion পাঠান\n4. Dynamic watermark সহ leaked video source scan করুন\n5. Audit log preserve করুন`,
    'content-approval': `Course Approval Review\n\nCourse: ${cleanTopic}\nStatus: Changes Required\n\nChecks:\n✅ Syllabus structure আছে\n✅ First module free preview আছে\n⚠️ Certificate rule আরও স্পষ্ট করা দরকার\n⚠️ PDF source/copyright declaration missing\n⚠️ Quiz explanation কিছু জায়গায় খুব ছোট\n\nApproval Decision:\n- Publish allowed only after copyright declaration + 5 sample MCQ review\n\nAdmin Note:\nআইন শিক্ষা কোর্সে “teacher-reviewed educational content” badge দিন, কিন্তু legal advice হিসেবে promote করবেন না।`,
    'pricing-growth': `Pricing & Growth Plan\n\nCurrent Funnel Idea:\n- First module free\n- Payment after MCQ completion\n- Written feedback + certificate as premium value\n\nRecommended Pricing:\n- PRB Mini Course: ৳499-799\n- Full Law Mastery: ৳2,500-4,500\n- Bundle with school textbooks later: monthly subscription\n\nCampaigns:\n1. Free module completed but unpaid → 24h payment reminder\n2. MCQ score > 70% → “continue to advanced module” offer\n3. Pending checkout → bKash/Nagad help SMS\n\nGrowth Alert:\nযদি free-to-paid conversion < 8%, preview module শেষে teacher feedback sample দেখান।`,
    'support-agent': `Support Triage Draft\n\nTicket Type: Video/Payment/Assignment\nPriority: Medium\n\nReply Template:\n“আপনার সমস্যার জন্য দুঃখিত। অনুগ্রহ করে আপনার কোর্সের নাম, পেমেন্ট নম্বর/ট্রানজেকশন ID এবং কোন মডিউলে সমস্যা হচ্ছে লিখে পাঠান। আমরা দ্রুত যাচাই করছি।”\n\nEscalation Rules:\n- Payment success but course locked → High priority\n- Video not playing for many users → Tech team\n- Assignment upload failed near deadline → Teacher/admin extension queue\n\nInternal Checklist:\n1. Payment log check\n2. Enrollment status check\n3. Device/session limit check\n4. CDN/video token check`,
    'notification-maker': `Notification Pack\n\nPush:\n“আপনি ফ্রি মডিউল শেষ করেছেন! এখন পূর্ণ কোর্স আনলক করে লিখিত ফিডব্যাক ও সার্টিফিকেটের পথে এগিয়ে যান।”\n\nSMS:\n“LearnHub: আপনার ${cleanTopic} কোর্সের পরবর্তী মডিউল প্রস্তুত। পেমেন্ট সম্পন্ন করে এখনই চালু করুন।”\n\nEmail Subject:\nআপনার আইন শিক্ষা journey থেমে আছে—পরবর্তী মডিউল আনলক করুন\n\nEmail Body:\nপ্রথম মডিউল শেষ করার জন্য অভিনন্দন। পূর্ণ কোর্সে আপনি পাবেন advanced video lessons, MCQ bank, written answer marking এবং certificate।`,
  };

  if (outputFormat === 'json') {
    return asJson({
      agent: agentId,
      topic: cleanTopic,
      difficulty,
      requestedCount: count,
      sourceSummary,
      output: resultMap[agentId],
      nextActions: ['Teacher/Admin review', 'Save draft', 'Attach to course/module', 'Queue notification if needed'],
    });
  }

  if (outputFormat === 'checklist') {
    return `Checklist Mode: ${cleanTopic}\n\n${agents.find((agent) => agent.id === agentId)?.pipeline.map((step, index) => `☐ ${index + 1}. ${step}`).join('\n')}\n\nReview Notes:\n${resultMap[agentId]}`;
  }

  if (outputFormat === 'table') {
    return `| Field | Value |\n|---|---|\n| Agent | ${agentId} |\n| Topic | ${cleanTopic} |\n| Difficulty | ${difficulty} |\n| Count | ${count} |\n| Review Required | Yes |\n\n${resultMap[agentId]}`;
  }

  return resultMap[agentId];
};

const getJobs = (role: AgentRole): AgentJob[] =>
  role === 'teacher'
    ? [
        { id: 'job-1', agent: 'PDF থেকে MCQ', status: 'Ready', title: 'PRB Module 1 থেকে ২০টি MCQ', note: 'Answer key ও explanation ready', priority: 'Medium' },
        { id: 'job-2', agent: 'ভিডিও এডিট সহকারী', status: 'Queued', title: 'Lesson 2 caption + trim plan', note: 'Subtitle review pending', priority: 'Low' },
        { id: 'job-3', agent: 'আইন/ধারা যাচাই', status: 'Review', title: 'CrPC Search lesson citation check', note: 'Teacher verification required', priority: 'High' },
      ]
    : [
        { id: 'job-4', agent: 'ফ্রড watchdog', status: 'Alert', title: 'Multiple device anomaly', note: '1 account, 4 devices, 12 minutes', priority: 'High' },
        { id: 'job-5', agent: 'কোর্স approval', status: 'Review', title: 'New school textbook course pending', note: 'Copyright declaration missing', priority: 'High' },
        { id: 'job-6', agent: 'প্রাইসিং গ্রোথ', status: 'Ready', title: 'Free module conversion report', note: 'Payment reminder suggested', priority: 'Medium' },
      ];

export const AIAgentCenter: React.FC<{ role: AgentRole }> = ({ role }) => {
  const visibleAgents = useMemo(() => agents.filter((agent) => agent.role === role || agent.role === 'both'), [role]);
  const [selectedAgent, setSelectedAgent] = useState<AgentId>(visibleAgents[0]?.id || 'prompt-coach');
  const [topic, setTopic] = useState('PRB গুরুত্বপূর্ণ বিধি: ডিউটি, রিপোর্ট ও জবাবদিহিতা');
  const [sourceText, setSourceText] = useState(samplePdfText);
  const [difficulty, setDifficulty] = useState<Difficulty>('exam');
  const [outputFormat, setOutputFormat] = useState<OutputFormat>('draft');
  const [count, setCount] = useState(10);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [output, setOutput] = useState(() => makeOutput(visibleAgents[0]?.id || 'prompt-coach', 'PRB গুরুত্বপূর্ণ বিধি: ডিউটি, রিপোর্ট ও জবাবদিহিতা', samplePdfText, 'exam', 'draft', 10));

  const selected = agents.find((agent) => agent.id === selectedAgent) || visibleAgents[0];
  const jobs = getJobs(role);

  const handleSelectAgent = (id: AgentId) => {
    setSelectedAgent(id);
    setOutput(makeOutput(id, topic, sourceText, difficulty, outputFormat, count));
    setCopied(false);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setCopied(false);
    window.setTimeout(() => {
      setOutput(makeOutput(selectedAgent, topic, sourceText, difficulty, outputFormat, count));
      setIsGenerating(false);
    }, 450);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/50 to-slate-900 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-fuchsia-600 flex items-center justify-center text-white shadow-xl">
              <Bot className="w-7 h-7" />
            </div>
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono text-[10px] uppercase font-bold border border-indigo-500/30">
                LearnHub AI Agent Operating System
              </span>
              <h2 className="text-2xl font-extrabold text-white mt-2">AI Agent Center</h2>
              <p className="text-sm text-slate-400 max-w-3xl mt-1">
                আইন শিক্ষা থেকে স্কুল পাঠ্যবই—স্ক্রিপ্ট, MCQ, PDF analysis, video/image prompt, feedback, notification, fraud/copyright alert এবং admin recommendation workflow।
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3">
              <p className="text-2xl font-black text-white">{visibleAgents.length}</p>
              <p className="text-slate-500">Active Agents</p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3">
              <p className="text-2xl font-black text-emerald-400">Human</p>
              <p className="text-slate-500">Review Gate</p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3">
              <p className="text-2xl font-black text-amber-400">BN</p>
              <p className="text-slate-500">Bangla-first</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-1 bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white flex items-center gap-2"><Sparkles className="w-4 h-4 text-indigo-400" /> Agents</h3>
            <span className="text-[10px] font-mono text-slate-500 uppercase">{role} mode</span>
          </div>
          <div className="space-y-3 max-h-[780px] overflow-y-auto pr-1">
            {visibleAgents.map((agent) => (
              <button
                key={agent.id}
                onClick={() => handleSelectAgent(agent.id)}
                className={`w-full text-left rounded-2xl border p-4 transition-all ${
                  selectedAgent === agent.id
                    ? 'border-indigo-500 bg-indigo-950/30 shadow-lg shadow-indigo-500/10'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${agent.color} flex items-center justify-center text-white shrink-0`}>
                    {agent.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-white">{agent.banglaTitle}</h4>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">{agent.category}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{agent.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="xl:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${selected.color} flex items-center justify-center text-white`}>
                {selected.icon}
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">{selected.banglaTitle}</h3>
                <p className="text-xs text-slate-400">{selected.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-2">
                <span className="text-xs font-bold text-slate-300">Topic / Course / Module</span>
                <input
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="যেমন: PRB বিধি ৩০, CrPC Search & Seizure"
                />
              </label>

              <label className="space-y-2">
                <span className="text-xs font-bold text-slate-300">Upload PDF / Paste Text</span>
                <div className="w-full bg-slate-950 border border-dashed border-slate-700 rounded-2xl px-4 py-3 text-xs text-slate-400 flex items-center gap-2">
                  <UploadCloud className="w-4 h-4 text-indigo-400" />
                  Demo mode: PDF text paste করলে OCR/vector pipeline-এর output simulate করবে
                </div>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="space-y-2">
                <span className="text-xs font-bold text-slate-300">Difficulty</span>
                <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)} className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option value="beginner">Beginner</option>
                  <option value="standard">Standard</option>
                  <option value="advanced">Advanced</option>
                  <option value="exam">Exam-focused</option>
                </select>
              </label>
              <label className="space-y-2">
                <span className="text-xs font-bold text-slate-300">Output Format</span>
                <select value={outputFormat} onChange={(e) => setOutputFormat(e.target.value as OutputFormat)} className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option value="draft">Editable Draft</option>
                  <option value="checklist">Checklist</option>
                  <option value="json">JSON</option>
                  <option value="table">Table</option>
                </select>
              </label>
              <label className="space-y-2">
                <span className="text-xs font-bold text-slate-300">Question/Item Count</span>
                <input type="number" min={3} max={50} value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </label>
            </div>

            <label className="space-y-2 block">
              <span className="text-xs font-bold text-slate-300">PDF/Text Content</span>
              <textarea
                rows={5}
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="PDF থেকে কপি করা টেক্সট এখানে দিন..."
              />
            </label>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
              <p className="text-xs font-bold text-slate-300 mb-3">Agent Workflow</p>
              <div className="flex flex-wrap gap-2">
                {selected.pipeline.map((step, index) => (
                  <span key={step} className="text-[11px] px-3 py-1.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {index + 1}. {step}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                {isGenerating ? 'Generating...' : 'Generate AI Output'}
              </button>
              <button
                onClick={() => {
                  setTopic('PRB গুরুত্বপূর্ণ বিধি: ডিউটি, রিপোর্ট ও জবাবদিহিতা');
                  setSourceText(samplePdfText);
                  setOutput(makeOutput(selectedAgent, 'PRB গুরুত্বপূর্ণ বিধি: ডিউটি, রিপোর্ট ও জবাবদিহিতা', samplePdfText, difficulty, outputFormat, count));
                }}
                className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> Reset Demo
              </button>
              <button
                onClick={handleCopy}
                className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold flex items-center justify-center gap-2"
              >
                <Copy className="w-4 h-4" /> {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Generated Output</h3>
              <span className="text-[10px] text-slate-500 font-mono uppercase">Preview / editable / review required</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-200 bg-slate-950 rounded-2xl border border-slate-800 p-5 min-h-[320px] overflow-x-auto">
              {output}
            </pre>
          </div>
        </div>

        <div className="xl:col-span-1 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
            <h3 className="font-bold text-white flex items-center gap-2"><ClipboardList className="w-4 h-4 text-indigo-400" /> Agent Job Queue</h3>
            {jobs.map((job) => {
              const statusClass = job.status === 'Alert' ? 'bg-rose-950 text-rose-300 border-rose-800' : job.status === 'Review' ? 'bg-amber-950 text-amber-300 border-amber-800' : job.status === 'Ready' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' : 'bg-indigo-950 text-indigo-300 border-indigo-800';
              return (
                <div key={job.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] text-slate-500 font-mono">{job.agent}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${statusClass}`}>{job.status}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">{job.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{job.note}</p>
                  <p className="text-[10px] text-slate-500">Priority: {job.priority}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs text-slate-300">
              <AlertTriangle className="w-5 h-5 text-amber-400 mb-2" />
              Copyright-safe rewrite, citation reminder, source declaration এবং copied text warning workflow রাখা হয়েছে।
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs text-slate-300">
              <ShieldAlert className="w-5 h-5 text-rose-400 mb-2" />
              Fraud score, device anomaly, payment risk, leaked-video alert এবং admin audit queue যুক্ত করা হয়েছে।
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs text-slate-300">
              <Bot className="w-5 h-5 text-indigo-400 mb-2" />
              বাস্তব API যুক্ত করলে LLM + OCR + vector DB + queue worker + notification service দিয়ে production automation হবে।
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
