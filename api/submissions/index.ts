import { createSubmissionRecord, listSubmissions, storageMode } from '../_lib/database';
import { requireAuth } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method === 'GET') {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    return json(res, 200, { ok: true, submissions: await listSubmissions(auth.user.role, auth.user.id), storageMode: storageMode() });
  }

  if (req.method === 'POST') {
    const auth = await requireAuth(req, res, ['student']);
    if (!auth) return;
    const body = await getBody<any>(req);
    if (!body.courseId || !body.moduleId || !body.answerText) return json(res, 400, { ok: false, message: 'courseId, moduleId and answerText are required' });
    if (!auth.user.enrolledCourseIds.includes(body.courseId)) return json(res, 402, { ok: false, message: 'Paid enrollment required before written assignment submission' });
    const submission = await createSubmissionRecord({
      courseId: body.courseId,
      moduleId: body.moduleId,
      studentId: auth.user.id,
      answerText: body.answerText,
      fileUrls: Array.isArray(body.fileUrls) ? body.fileUrls : [],
    });
    return json(res, 201, { ok: true, submission, storageMode: storageMode() });
  }
  return methodNotAllowed(res, ['GET', 'POST']);
}
