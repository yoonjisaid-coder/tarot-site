// The six supported languages and how each one appears in URLs, <html lang>, hreflang and Open Graph.
// English is the default and lives at the site root; every other language has a path prefix.
export const LANGS=['en','ko','ja','es','pt-BR','de'] as const;
export type Lang=typeof LANGS[number];
export const DEFAULT_LANG:Lang='en';

// URL path prefix (lowercase, as used in /pt-br/...). English has none.
export const PREFIX:Record<Lang,string>={en:'','ko':'ko',ja:'ja',es:'es','pt-BR':'pt-br',de:'de'};
// Native names for the language selector.
export const LANG_NAME:Record<Lang,string>={en:'English',ko:'한국어',ja:'日本語',es:'Español','pt-BR':'Português (Brasil)',de:'Deutsch'};
export const OG_LOCALE:Record<Lang,string>={en:'en_US',ko:'ko_KR',ja:'ja_JP',es:'es_ES','pt-BR':'pt_BR',de:'de_DE'};

// Languages whose pages may be indexed. New translations stay out of the sitemap and hreflang, and carry
// noindex, until a person has reviewed them; add a language here once its review is approved.
export const INDEXABLE:readonly Lang[]=['en','ko'];
export const isIndexable=(lang:Lang)=>INDEXABLE.includes(lang);

// Route segment value (the [lang] param) → Lang. The internal segment for English is "en".
export function langFromSegment(seg:string|undefined):Lang|null{
 if(seg==='en')return 'en';
 return (LANGS.find(l=>PREFIX[l]===seg)??null);
}
// Legacy ?lang= values (and any case) → Lang.
export function langFromQuery(value:string|null|undefined):Lang|null{
 if(!value)return null;const v=value.toLowerCase();
 return LANGS.find(l=>l.toLowerCase()===v||PREFIX[l]===v)??null;
}
// Public path for a page in a language: "/card-meanings" → "/ja/card-meanings"; English stays unprefixed.
export function localizedPath(lang:Lang,path:string){
 const p=path.startsWith('/')?path:`/${path}`;
 if(!PREFIX[lang])return p;
 return p==='/'?`/${PREFIX[lang]}`:`/${PREFIX[lang]}${p}`;
}
// Strip a language prefix from a path: "/pt-br/about" → {lang:'pt-BR', path:'/about'}; "/en/about" → {lang:'en', path:'/about'}.
export function splitLocalePath(pathname:string):{lang:Lang;path:string}{
 const seg=pathname.split('/')[1];
 const lang=seg?langFromSegment(seg):null;
 if(!lang)return {lang:'en',path:pathname||'/'};
 const rest=pathname.slice(seg.length+1);
 return {lang,path:rest||'/'};
}

// The language of a page from its [lang] route param; unknown segments are a 404.
export async function pageLang(params:Promise<{lang:string}>):Promise<Lang>{
 const {notFound}=await import('next/navigation');
 const lang=langFromSegment((await params).lang);
 if(!lang)return notFound();
 return lang;
}
