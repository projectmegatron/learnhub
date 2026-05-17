import { submissions } from '../_lib/database';
import { requireAuth } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const auth = requireAuth(req, res, ['teacher']);
  if (!auth) return;
  const body = await getBody<{ submissionId: string; score: number; teacherFeedback: string; resubmit?: boolean }>(req);
  const submission = submissions.find((item) => item.id === body.submissionId);
  if (!submission) return json(res, 404, { ok: false, message: 'Submission not found' });
  submission.score = Number(body.score || 0);
  submission.teacherFeedback = String(body.teacherFeedback || '');
  submission.status = body.resubmit ? 'resubmit' : 'graded';
  return json(res, 200, { ok: true, submission });
}
