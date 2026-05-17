import { courses } from '../_lib/database';
import { requireAuth } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method === 'GET') {
    return json(res, 200, { ok: true, courses: courses.filter((course) => course.isPublished || course.status === 'approved') });
  }
  if (req.method === 'POST') {
    const auth = requireAuth(req, res, ['teacher']);
    if (!auth) return;
    const body = await getBody<any>(req);
    const title = String(body.title || '').trim();
    const banglaTitle = String(body.banglaTitle || title).trim();
    if (!title) return json(res, 400, { ok: false, message: 'Course title is required' });
    const course = {
      id: `course-${Date.now()}`,
      title,
      banglaTitle,
      category: body.category || 'Law Education',
      price: Number(body.price || 0),
      status: 'pending_review' as const,
      ownerTeacherId: auth.user.id,
      freePreviewModuleCount: Number(body.freePreviewModuleCount || 1),
      freePreviewLessonCount: Number(body.freePreviewLessonCount || 3),
      isPublished: false,
      createdAt: new Date().toISOString(),
    };
    courses.unshift(course);
    return json(res, 201, { ok: true, course, message: 'Course submitted for admin approval' });
  }
  return methodNotAllowed(res, ['GET', 'POST']);
}
