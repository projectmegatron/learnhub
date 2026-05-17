export const json = (res: any, status: number, data: unknown) => {
  res.status(status).setHeader('Content-Type', 'application/json');
  return res.end(JSON.stringify(data));
};

export const methodNotAllowed = (res: any, allowed: string[]) => {
  res.setHeader('Allow', allowed.join(', '));
  return json(res, 405, { ok: false, message: `Method not allowed. Use ${allowed.join(' or ')}.` });
};

export const getBody = async <T = any>(req: any): Promise<T> => {
  if (req.body) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(Buffer.from(chunk));
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : ({} as T);
};
