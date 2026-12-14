import { NextResponse } from 'next/server';
export function middleware(req) {
  const password = process.env.CARDVALUE_PREVIEW_PASSWORD;
  if (!password) return new NextResponse('Private preview not configured.', {status:503});
  const expected = 'Basic ' + btoa('preview:' + password);
  if (req.headers.get('authorization') !== expected) return new NextResponse('Private preview', {status:401,headers:{'WWW-Authenticate':'Basic realm="CardValue"','Cache-Control':'no-store'}});
  return NextResponse.next();
}
export const config = {matcher:['/((?!_next/static|_next/image|favicon.ico).*)']};