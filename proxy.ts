import {NextResponse,type NextRequest} from 'next/server';
import {langFromQuery,localizedPath,splitLocalePath} from './lib/i18n';

// Language routing.
// - Old ?lang= links (e.g. /card-meanings/ace-of-cups?lang=ko) redirect permanently to the language path
//   (/ko/card-meanings/ace-of-cups). The #result= fragment of shared readings survives the redirect.
// - /en/... redirects to the unprefixed English URL so English has a single public address.
// - Unprefixed paths are English; they are rewritten internally to the /en route segment.
// Every page request carries x-untold-lang so the 404 page can answer in the right language.
export function proxy(request:NextRequest){
 const url=request.nextUrl;
 const legacy=url.searchParams.get('lang');
 const firstSeg=url.pathname.split('/')[1];
 const {lang:pathLang,path}=splitLocalePath(url.pathname);
 if(legacy!==null||firstSeg==='en'){
  const lang=langFromQuery(legacy)??pathLang;
  const target=url.clone();
  target.pathname=localizedPath(lang,path);
  target.searchParams.delete('lang');
  return NextResponse.redirect(target,301);
 }
 const headers=new Headers(request.headers);headers.set('x-untold-lang',pathLang);
 if(pathLang!=='en')return NextResponse.next({request:{headers}});
 const internal=url.clone();
 internal.pathname=url.pathname==='/'?'/en':`/en${url.pathname}`;
 return NextResponse.rewrite(internal,{request:{headers}});
}

// Pages only: skip build assets, card images, metadata routes and files with an extension.
export const config={matcher:['/((?!_next/|cards/|robots\\.txt|sitemap\\.xml|.*\\.[a-zA-Z0-9]+$).*)']};
