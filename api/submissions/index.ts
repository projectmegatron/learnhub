import { submissions } from '../_lib/database';
import { requireAuth } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method === 'GET') {
    const auth = requireAuth(req, res);
    if (!auth) return;
    if (auth.user.role === 'teacher') return json(res, 200, { ok: true, submissions });
    return json(res, 200, { ok: true, submissions: submissions.filter((item) => item.studentId === auth.user.id) });
  }

  if (req.method === 'POST') {
    const auth = requireAuth(req, res, ['student']);
    if (!auth) return;
    const body = await getBody<any>(req);
    if (!body.courseId || !body.moduleId || !body.answerText) return json(res, 400, { ok: false, message: 'courseId, moduleId and answerText are required' });
    if (!auth.user.enrolledCourseIds.includes(body.courseId)) return json(res, 402, { ok: false, message: 'Paid enrollment required before written assignment submission' });
    const submission = {
      id: `sub-${Date.now()}`,
      courseId: body.courseId,
      moduleId: body.moduleId,
      studentId: auth.user.id,
      answerText: body.answerText,
      fileUrls: Array.isArray(body.fileUrls) ? body.fileUrls : [],
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
    };
    submissions.unshift(submission);
    return json(res, 201, { ok: true, submission });
  }
  return methodNotAllowed(res, ['GET', 'POST']);
}
