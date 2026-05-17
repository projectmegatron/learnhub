import { findUserById, payments } from '../_lib/database';
import { requireAuth } from '../_lib/auth';
import { getBody, json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const auth = requireAuth(req, res, ['admin']);
  if (!auth) return;
  const body = await getBody<{ paymentId: string; status: 'verified' | 'rejected' }>(req);
  const payment = payments.find((item) => item.id === body.paymentId);
  if (!payment) return json(res, 404, { ok: false, message: 'Payment not found' });
  payment.status = body.status;
  if (body.status === 'verified') {
    const user = findUserById(payment.userId);
    if (user && !user.enrolledCourseIds.includes(payment.courseId)) user.enrolledCourseIds.push(payment.courseId);
  }
  return json(res, 200, { ok: true, payment, message: body.status === 'verified' ? 'Course unlocked for student' : 'Payment rejected' });
}
