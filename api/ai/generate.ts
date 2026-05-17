import { requireAuth } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

const templates: Record<string, string> = {
  script: 'ভিডিও স্ক্রিপ্ট: hook → learning objective → law explanation → example → MCQ recap → assignment instruction.',
  mcq: 'MCQ output: question, 4 options, correct answer, explanation, legal source note, difficulty.',
  written: 'Written question output: prompt, expected points, rubric, model answer outline, marking warning.',
  image: 'Image prompt output: legal classroom scene, clean educational style, no copyrighted logo, Bengali context.',
  fraud: 'Fraud alert output: event, risk score, evidence, recommended admin action, notification text.',
};

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const auth = requireAuth(req, res);
  if (!auth) return;
  if (!['teacher', 'admin'].includes(auth.user.role)) return json(res, 403, { ok: false, message: 'Only teacher/admin can use AI agents' });
  const body = await getBody<{ agentType: string; input: string; itemCount?: number }>(req);
  const agentType = body.agentType || 'script';
  return json(res, 200, {
    ok: true,
    mode: process.env.AI_PROVIDER ? 'provider-ready' : 'template-fallback',
    agentType,
    output: `${templates[agentType] || templates.script}\n\nInput summary: ${String(body.input || '').slice(0, 500)}\nItems: ${body.itemCount || 5}\nHuman review required before publishing.`,
  });
}
