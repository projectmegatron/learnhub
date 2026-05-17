# LearnHub real-use setup guide

এই ভার্সন শুধু demo UI নয়। Supabase environment variables দিলে JWT Auth, RBAC, course create, payment pending/verify, enrollment unlock, written submission ও teacher grading database-এ save হবে।

## 1) Supabase এ যা করবেন

1. supabase.com এ GitHub দিয়ে login করুন।
2. New Project তৈরি করুন।
3. Project Settings → API থেকে নিচের ২টি নিন:
   - Project URL → `SUPABASE_URL`
   - service_role secret key → `SUPABASE_SERVICE_ROLE_KEY`
4. SQL Editor খুলুন।
5. প্রথমে `supabase/schema.sql` copy/paste করে Run করুন।
6. এরপর `supabase/seed.sql` copy/paste করে Run করুন।

## 2) Vercel Environment Variables

Vercel → Project → Settings → Environment Variables এ দিন:

```text
JWT_SECRET=নিজের-লম্বা-৩২+-অক্ষরের-secret
JWT_ACCESS_EXPIRES_IN=8h
JWT_REFRESH_EXPIRES_IN=30d
SUPABASE_URL=আপনার Supabase Project URL
SUPABASE_SERVICE_ROLE_KEY=আপনার Supabase service_role secret
VITE_API_BASE_URL=
```

তারপর Redeploy দিন।

## 3) real-use check

Deploy হওয়ার পর এই flow পরীক্ষা করুন:

1. Register দিয়ে নতুন student account তৈরি করুন।
2. Student হিসেবে paid course এ payment submit করুন।
3. Admin account দিয়ে login করুন।
4. Admin Dashboard/API থেকে pending payment verify করুন।
5. Student আবার login করলে course enrollment API থেকে active হবে।
6. Student লিখিত উত্তর submit করবে।
7. Teacher login করে submission grade করবে।

## 4) Important security note

`SUPABASE_SERVICE_ROLE_KEY` কখনো frontend code-এ দিবেন না। শুধু Vercel serverless environment variable হিসেবে দিবেন।

## 5) এখনো যেগুলো next phase

- Real video upload: Cloudflare R2 signed upload
- HLS encoding worker: FFmpeg VPS/queue
- Real AI model integration: `/api/ai/generate` route-এ OpenAI/Gemini/Claude call
- Payment gateway automation: SSLCommerz/bKash/Nagad API
- Email/SMS OTP verification
- Full audit log and admin user management
