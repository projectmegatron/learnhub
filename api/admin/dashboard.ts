import { getAdminSummary, listCourses, listPayments, listSubmissions, storageMode } from '../_lib/database';
import { requireAuth } from '../_lib/auth';
import { json, methodNotAllowed } from '../_lib/response';

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') return methodNotAllowed(res, ['GET']);
  const auth = await requireAuth(req, res, ['admin']);
  if (!auth) return;
  const [summary, courses, payments, submissions] = await Promise.all([
    getAdminSummary(),
    listCourses(true),
    listPayments(),
    listSubmissions('admin', auth.user.id),
  ]);
  return json(res, 200, {
    ok: true,
    storageMode: storageMode(),
    summary,
    reviewQueue: {
      pendingCourses: courses.filter((c) => c.status === 'pending_review'),
      pendingPayments: payments.filter((p) => p.status === 'pending'),
      pendingSubmissions: submissions.filter((s) => s.status === 'pending'),
    },
    alerts: [
      { type: 'copyright', severity: 'high', message: 'Run copyright scan before publishing uploaded course videos.' },
      { type: 'fraud', severity: 'medium', message: 'Verify repeated device/IP use before approving suspicious payments.' },
    ],
  });
}
