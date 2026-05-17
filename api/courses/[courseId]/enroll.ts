import { courses, payments } from '../../_lib/database';
import { requireAuth } from '../../_lib/auth';
import { getBody, json, methodNotAllowed } from '../../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const auth = requireAuth(req, res, ['student']);
  if (!auth) return;
  const courseId = req.query.courseId as string;
  const course = courses.find((item) => item.id === courseId);
  if (!course) return json(res, 404, { ok: false, message: 'Course not found' });
  const body = await getBody<{ method?: 'manual_bkash' | 'manual_nagad' | 'free'; trxId?: string }>(req);

  if (course.price <= 0 || body.method === 'free') {
    if (!auth.user.enrolledCourseIds.includes(course.id)) auth.user.enrolledCourseIds.push(course.id);
    return json(res, 200, { ok: true, enrollmentStatus: 'active', message: 'Free course enrolled' });
  }

  const payment = {
    id: `pay-${Date.now()}`,
    userId: auth.user.id,
    courseId: course.id,
    amount: course.price,
    method: body.method || 'manual_bkash',
    trxId: body.trxId,
    status: 'pending' as const,
    createdAt: new Date().toISOString(),
  };
  payments.unshift(payment);
  return json(res, 202, { ok: true, payment, enrollmentStatus: 'payment_pending', message: 'Payment submitted. Admin verification required.' });
}
