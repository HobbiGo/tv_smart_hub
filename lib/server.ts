import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

const COOKIE_NAME = 'sth_admin';
const SESSION_SECONDS = 60 * 60 * 8;
function secret() { return process.env.ADMIN_SESSION_SECRET || ''; }
function signature(value: string) { return createHmac('sha256', secret()).update(value).digest('hex'); }
export function validAdminPassword(value: string) {
  const expected = process.env.ADMIN_PASSWORD || '';
  if (!expected || !value) return false;
  const candidate = Buffer.from(value); const reference = Buffer.from(expected);
  if (candidate.length !== reference.length) return false;
  return timingSafeEqual(candidate, reference);
}
export async function createAdminSession() {
  if (!secret() || secret().length < 32) throw new Error('ADMIN_SESSION_SECRET harus minimal 32 karakter.');
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const value = String(expires);
  const jar = await cookies();
  jar.set(COOKIE_NAME, value + '.' + signature(value), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: SESSION_SECONDS });
}
export async function isAdmin() {
  const jar = await cookies();
  const raw = jar.get(COOKIE_NAME)?.value || '';
  const [expires, sig] = raw.split('.');
  if (!expires || !sig || !secret()) return false;
  const expected = signature(expires);
  const a = Buffer.from(sig); const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  return Number(expires) > Math.floor(Date.now() / 1000);
}
export async function requireAdmin() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 401 });
  return null;
}
export async function supabaseRequest(path: string, init: RequestInit = {}) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Supabase belum dikonfigurasi. Isi SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY.');
  // New Supabase sb_secret_* keys are API keys, not JWTs. Send them via apikey only;
  // retain Authorization: Bearer for legacy service_role JWT keys.
  const headers: Record<string, string> = {
    apikey: key,
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string> || {}),
  };
  if (!key.startsWith('sb_secret_')) headers.Authorization = 'Bearer ' + key;
  return fetch((url.endsWith('/') ? url.slice(0, -1) : url) + '/rest/v1/' + path, { ...init, headers, cache: 'no-store' });
}
