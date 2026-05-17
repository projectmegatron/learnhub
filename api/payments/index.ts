import { createPayment, listPayments, listCourses, storageMode } from '../_lib/database';
import { requireAuth } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method === 'GET') {
    const auth = await requireAuth(req, res, ['admin']);
    if (!auth) return;
    return json(res, 200, { ok: true, payments: await listPayments(), storageMode: storageMode() });
  }
  if (req.method === 'POST') {
    const auth = await requireAuth(req, res, ['student']);
    if (!auth) return;
    const body = await getBody<any>(req);
    const courseId = String(body.courseId || '').trim();
    const courses = await listCourses(true);
    const course = courses.find((c) => c.id === courseId);
    if (!course) return json(res, 404, { ok: false, message: 'Course not found' });
    const trxId = String(body.trxId || '').trim();
    if (!trxId) return json(res, 400, { ok: false, message: 'bKash/Nagad transaction ID required' });
    const payment = await createPayment({ userId: auth.user.id, courseId, amount: course.price, method: body.method || 'manual_bkash', trxId });
    return json(res, 201, { ok: true, payment, message: 'Payment submitted. Admin will verify and unlock course.', storageMode: storageMode() });
  }
  return methodNotAllowed(res, ['GET', 'POST']);
}
