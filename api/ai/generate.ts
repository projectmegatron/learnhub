import { requireAuth } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

const templateOutput = (agentType: string, input: any) => ({
  agentType,
  title: input.title || input.topic || 'আইন শিক্ষা কনটেন্ট',
  output: [
    'মানব যাচাই বাধ্যতামূলক: আইন/বিধির সঠিক ধারা মূল বই বা সরকারি উৎস থেকে মিলিয়ে নিন।',
    'ভিডিও স্ক্রিপ্ট: ভূমিকা → মূল বিধি/ধারা → বাস্তব উদাহরণ → পরীক্ষার টিপস → MCQ/লিখিত প্রস্তুতি।',
    'MCQ sample: প্রশ্ন, ৪টি অপশন, সঠিক উত্তর, ব্যাখ্যা, difficulty, source reference।',
    'Copyright-safe instruction: uploaded PDF থেকে সরাসরি দীর্ঘ অংশ কপি না করে নিজের ভাষায় ব্যাখ্যা করুন।',
  ],
});

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const auth = await requireAuth(req, res, ['teacher', 'admin']);
  if (!auth) return;
  const body = await getBody<any>(req);
  const agentType = String(body.agentType || 'course_helper');
  // Cost-safe MVP: API key থাকলেও default template fallback; real model integration can be enabled from this single route.
  return json(res, 200, { ok: true, requiresHumanReview: true, result: templateOutput(agentType, body.input || body), requestedBy: auth.publicUser });
}
