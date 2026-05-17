import { gradeSubmissionRecord, storageMode } from '../_lib/database';
import { requireAuth } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const auth = await requireAuth(req, res, ['teacher']);
  if (!auth) return;
  const body = await getBody<{ submissionId: string; score: number; feedback: string; resubmit?: boolean }>(req);
  if (!body.submissionId) return json(res, 400, { ok: false, message: 'submissionId required' });
  const submission = await gradeSubmissionRecord(body.submissionId, { score: Number(body.score || 0), feedback: body.feedback || '', resubmit: body.resubmit });
  if (!submission) return json(res, 404, { ok: false, message: 'Submission not found' });
  return json(res, 200, { ok: true, submission, storageMode: storageMode() });
}
