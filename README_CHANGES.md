# LearnHub Law-First LMS — Fixed Version

## কোন ZIP রাখা হয়েছে
দুটি আপলোড করা ZIP যাচাই করে `comprehensive-lms-and-video-platform (1).zip` ভিত্তি হিসেবে রাখা হয়েছে। কারণ এতে AppContext, Course Marketplace, Payment Modal, Certificate Modal, Teacher Studio, Admin/Security dashboard এবং user journey তুলনামূলকভাবে বেশি সম্পূর্ণ ছিল।

## প্রধান সমস্যা/গ্যাপ যা ঠিক করা হয়েছে

1. **কোর্স ফোকাস জেনেরিক Web Development ছিল**
   - নতুন law-first bootcamp course যোগ করা হয়েছে: PRB, CrPC, Penal Code, Evidence Act।
   - ভবিষ্যতে School Textbook ও অন্যান্য subject category রাখার ব্যবস্থা করা হয়েছে।

2. **Free Preview / Paywall logic ছিল না**
   - `freePreviewModuleCount`, `freePreviewLessonCount`, `freePreviewNote` course model-এ যোগ করা হয়েছে।
   - প্রথম মডিউল ফ্রি দেখা যাবে।
   - ফ্রি মডিউল শেষ হলে পরের মডিউল/মাইলস্টোনে payment required দেখাবে।
   - Course creator ভবিষ্যতে কতটুকু ফ্রি রাখবেন তা এই field দিয়ে নিয়ন্ত্রণ করতে পারবেন।

3. **Course Details পেইজে শুধু Enroll button ছিল**
   - unenrolled user-এর জন্য `Start Free Module Preview` button যোগ করা হয়েছে।
   - আলাদা `Pay & Unlock Full Course` button রাখা হয়েছে।
   - free preview note/description দেখানো হয়েছে।

4. **Learning Page-এ unpaid user locked content খুলে ফেলতে পারত**
   - module-level access guard যোগ করা হয়েছে।
   - free module ছাড়া অন্য module খুলতে গেলে alert/paywall দেখাবে।
   - paid module-এর ভিডিও player না দেখিয়ে payment required card দেখাবে।

5. **Written Assignment free preview-তে জমা দেওয়ার ambiguity ছিল**
   - free preview user ভিডিও ও MCQ দেখতে পারবে।
   - written answer submission, file upload, teacher marking পেতে full enrollment/payment required করা হয়েছে।

6. **MCQ sample web development only ছিল**
   - law course-এর জন্য Bangla MCQ quiz যোগ করা হয়েছে।

7. **Teacher Course Builder category web development default ছিল**
   - default category `Law Education` করা হয়েছে।
   - `School Textbook` category যোগ করা হয়েছে।

## Build/Test

নিচের কমান্ড সফলভাবে চালানো হয়েছে:

```bash
npm run build
npx tsc --noEmit
```

## চালানোর নিয়ম

```bash
npm install
npm run dev
```

তারপর browser-এ Vite dev server URL খুলুন।

## গুরুত্বপূর্ণ নোট

এটি এখনো frontend prototype/demo। Real production-এর জন্য backend API, database, real payment gateway, real HLS/DRM video processing, authentication, file upload, server-side access control এবং audit logging আলাদাভাবে implement করতে হবে।

## AI Agent Center Added

This version adds a Bangla-first AI Agent Center for both Teacher and Admin dashboards.

### Teacher AI Agents
- Video Script Writer: topic থেকে hook, lesson script, example, recap এবং CTA তৈরি করে।
- PDF to MCQ: pasted PDF/text থেকে MCQ, answer key, explanation এবং difficulty-ready output দেয়।
- Question Bank Builder: video-end MCQ, module-end written question, rubric এবং model answer outline তৈরি করে।
- Video Creation Planner: scene plan, slide outline, voice-over, B-roll এবং image prompt সাজায়।
- Video Edit Assistant: trim/cut/caption/chapter marker/recap card checklist দেয়।
- Image Prompt Maker: thumbnail, lesson illustration এবং slide background prompt তৈরি করে।
- AI Prompt Coach: শিক্ষককে ভালো prompt লেখার formula ও উদাহরণ শেখায়।
- Notification Writer: student reminder, teacher marking reminder এবং payment unlock message লেখে।

### Admin AI Agents
- Admin Recommendation Agent: course approval, low completion, pending marking, payment issue এবং content gap recommend করে।
- Fraud & Copyright Watchdog: suspicious device/login/payment, leaked video, copied PDF/script এবং copyright risk alert করে।
- AI Prompt Coach: admin workflow prompt লিখতে সাহায্য করে।
- Notification Writer: SMS/email/push notification draft তৈরি করে।

### Current Implementation Note
The current UI is a working frontend simulation. Real AI integration can be connected later through a backend endpoint using OpenAI/Claude/Gemini, OCR for PDF extraction, vector database search, copyright similarity checks, and admin alert queues.
