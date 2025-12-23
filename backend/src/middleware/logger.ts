import { Context, Next } from 'hono';

export async function logger(c: Context, next: Next) {
  const start = Date.now();
  await next();
  const end = Date.now();
  console.log(`${c.req.method} ${c.req.url} - ${end - start}ms`);
}

