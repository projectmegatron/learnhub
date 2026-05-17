import { courses, payments, submissions, users } from '../_lib/database';
import { requireAuth } from '../_lib/auth';
import { json, methodNotAllowed } from '../_lib/response';

export default function handler(req: any, res: any) {
  if (req.method !== 'GET') return methodNotAllowed(res, ['GET']);
  const auth = requireAuth(req, res, ['admin']);
  if (!auth) return;
  return json(res, 200, {
    ok: true,
    metrics: {
      totalUsers: users.length,
      students: users.filter((u) => u.role === 'student').length,
      teachers: users.filter((u) => u.role === 'teacher').length,
      approvedCourses: courses.filter((c) => c.status === 'approved').length,
      pendingCourses: courses.filter((c) => c.status === 'pending_review').length,
      pendingPayments: payments.filter((p) => p.status === 'pending').length,
      pendingSubmissions: submissions.filter((s) => s.status === 'pending').length,
    },
    alerts: [
      { type: 'copyright', severity: 'warning', message: 'Uploaded PDF should be source-checked before MCQ generation.' },
      { type: 'fraud', severity: 'danger', message: 'Block same account on more than 2 devices until verified.' },
      { type: 'quality', severity: 'info', message: 'First module free preview must include clear learning outcome and MCQ.' },
    ],
  });
}
