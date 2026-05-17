import { updateCourseStatus, storageMode } from '../../_lib/database';
import { requireAuth } from '../../_lib/auth';
import { getBody, json, methodNotAllowed } from '../../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const auth = await requireAuth(req, res, ['admin']);
  if (!auth) return;
  const courseId = String(req.query?.courseId || '').trim();
  const body = await getBody<{ status: 'approved' | 'rejected' | 'pending_review' }>(req);
  const status = body.status || 'approved';
  const course = await updateCourseStatus(courseId, status);
  if (!course) return json(res, 404, { ok: false, message: 'Course not found' });
  return json(res, 200, { ok: true, course, message: status === 'approved' ? 'Course published' : 'Course status updated', storageMode: storageMode() });
}
