import { createEnrollment, createPayment, listCourses, storageMode } from '../../_lib/database';
import { requireAuth } from '../../_lib/auth';
import { getBody, json, methodNotAllowed } from '../../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const auth = await requireAuth(req, res, ['student']);
  if (!auth) return;
  const courseId = String(req.query?.courseId || '').trim();
  const courses = await listCourses(true);
  const course = courses.find((c) => c.id === courseId);
  if (!course) return json(res, 404, { ok: false, message: 'Course not found' });
  if (course.price <= 0) {
    await createEnrollment(auth.user.id, course.id);
    return json(res, 200, { ok: true, status: 'enrolled', message: 'Free course enrolled', storageMode: storageMode() });
  }
  const body = await getBody<any>(req);
  const payment = await createPayment({
    userId: auth.user.id,
    courseId: course.id,
    amount: course.price,
    method: body.method || 'manual_bkash',
    trxId: body.trxId,
  });
  return json(res, 201, { ok: true, status: 'payment_pending', payment, message: 'Payment submitted. Admin verification required.', storageMode: storageMode() });
}
