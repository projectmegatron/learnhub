import { createCourseRecord, listCourses, storageMode } from '../_lib/database';
import { requireAuth } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method === 'GET') {
    const includeAll = String(req.query?.includeAll || '') === 'true';
    return json(res, 200, { ok: true, courses: await listCourses(includeAll), storageMode: storageMode() });
  }
  if (req.method === 'POST') {
    const auth = await requireAuth(req, res, ['teacher']);
    if (!auth) return;
    const body = await getBody<any>(req);
    const title = String(body.title || '').trim();
    const banglaTitle = String(body.banglaTitle || title).trim();
    if (!title) return json(res, 400, { ok: false, message: 'Course title is required' });
    const course = await createCourseRecord({
      title,
      banglaTitle,
      category: body.category || 'Law Education',
      price: Number(body.price || 0),
      status: 'pending_review',
      ownerTeacherId: auth.user.id,
      freePreviewModuleCount: Number(body.freePreviewModuleCount || 1),
      freePreviewLessonCount: Number(body.freePreviewLessonCount || 3),
      isPublished: false,
    });
    return json(res, 201, { ok: true, course, message: 'Course submitted for admin approval', storageMode: storageMode() });
  }
  return methodNotAllowed(res, ['GET', 'POST']);
}
