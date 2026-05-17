# LearnHub JWT/Auth/RBAC Update — Bangla Guide

এই ভার্সনে demo localStorage role-switch বাদ দিয়ে production-ready structure যোগ করা হয়েছে। Vercel deployment-এ `/api` serverless routes চলবে এবং login করলে JWT access token + refresh token issue হবে।

## 1. নতুন কী যোগ হয়েছে

- `/api/auth/login` — email/password যাচাই করে JWT token দেয়
- `/api/auth/register` — student registration
- `/api/auth/me` — token যাচাই করে logged-in user দেয়
- `/api/auth/refresh` — refresh token দিয়ে নতুন access token
- `/api/courses` — public course list, teacher course create
- `/api/courses/[courseId]/enroll` — student enroll/payment pending flow
- `/api/submissions` — student written answer submit, teacher list
- `/api/submissions/grade` — teacher marking
- `/api/payments/verify` — admin payment verification
- `/api/admin/dashboard` — admin metrics/alerts
- `/api/ai/generate` — teacher/admin AI agent endpoint template
- `api/_lib/auth.ts` — bcrypt + JWT helper
- `api/_lib/rbac.ts` — role permission map
- `api/_lib/database.ts` — repository layer, later Supabase/PostgreSQL হবে
- `supabase/schema.sql` — future production database schema
- `.env.example` — Vercel/Supabase/R2/AI env template

## 2. Vercel-এ Environment Variables দিন

Vercel Dashboard → Project → Settings → Environment Variables:

```text
JWT_SECRET=আপনার ৩২ অক্ষরের বেশি random secret
JWT_ACCESS_EXPIRES_IN=8h
JWT_REFRESH_EXPIRES_IN=30d
VITE_API_BASE_URL=
```

`VITE_API_BASE_URL` blank রাখলে একই domain-এর `/api` ব্যবহার করবে।

## 3. Demo JWT Login

```text
Student: student@learnhub.test / demo123
Teacher: teacher@learnhub.test / demo123
Admin: admin@learnhub.test / demo123
```

## 4. RBAC Rules

```text
Student: course browse, free preview, enroll, quiz, assignment submit, certificate
Teacher: course create, video/studio, quiz build, submission grade, teacher AI
Admin: user control, course approval, payment verify, security logs, admin AI
```

ভুল role দিয়ে API call করলে 403 `Access denied by RBAC` আসবে।

## 5. Supabase later

প্রথমে free/demo deployment-এ in-memory repository ব্যবহার হবে। এরপর Supabase SQL Editor-এ `supabase/schema.sql` চালাবেন। তারপর `api/_lib/database.ts` কে Supabase client দিয়ে replace করলেই data permanently save হবে।

## 6. Important production notes

- `JWT_SECRET` অবশ্যই Vercel env-এ দিতে হবে।
- Demo password production account হিসেবে ব্যবহার করবেন না।
- Manual bKash/Nagad payment verify না হওয়া পর্যন্ত paid module unlock হবে না।
- Assignment submission API enrolled student ছাড়া গ্রহণ করে না।
- AI output publish করার আগে human review required।
