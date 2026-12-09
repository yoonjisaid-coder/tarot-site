import {NextResponse,type NextRequest} from 'next/server';

// Korean pages are the same routes with ?lang=ko. The root layout cannot read search params, so pass the
// page language to it in a request header; the layout uses it for <html lang>. Nothing is redirected or rewritten.
export function proxy(request:NextRequest){
 const langs=request.nextUrl.searchParams.getAll('lang');
 const headers=new Headers(request.headers);
 headers.set('x-untold-lang',langs.length===1&&langs[0]==='ko'?'ko':'en');
 return NextResponse.next({request:{headers}});
}

// Pages only: skip build assets, card images, metadata routes and files with an extension.
export const config={matcher:['/((?!_next/|cards/|robots\\.txt|sitemap\\.xml|.*\\.[a-zA-Z0-9]+$).*)']};
