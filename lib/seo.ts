import type {Metadata} from 'next';
import {INDEXABLE,OG_LOCALE,isIndexable,localizedPath,type Lang} from './i18n';

// Public origin used for canonical, hreflang, sitemap and social-preview URLs.
// Use the custom domain even when a page is requested through the Sites hostname.
export const SITE_URL='https://tarot.realizemylife.com';
export const SITE_NAME='Untold';

// hreflang values: BCP 47, matching <html lang>.
export const HREFLANG:Record<Lang,string>={en:'en',ko:'ko',ja:'ja',es:'es','pt-BR':'pt-BR',de:'de'};
// hreflang cluster for one page: every reviewed (indexable) language plus x-default (English, the root).
export function hreflangFor(path:string):Record<string,string>{
 return {...Object.fromEntries(INDEXABLE.map(l=>[HREFLANG[l],SITE_URL+localizedPath(l,path)])),'x-default':SITE_URL+path};
}

// Self-canonical + hreflang + Open Graph/Twitter for one page in one language. Languages still waiting for
// human review are noindex and stay out of the hreflang cluster until they are added to INDEXABLE.
export function pageMetadata({path,lang,title,description,image='/card-back.webp'}:{path:string;lang:Lang;title:string;description:string;image?:string}):Metadata{
 const url=localizedPath(lang,path);const indexable=isIndexable(lang);
 return {
  title,description,
  alternates:indexable?{canonical:url,languages:hreflangFor(path)}:{canonical:url},
  ...(indexable?{}:{robots:{index:false,follow:true}}),
  openGraph:{type:'website',siteName:SITE_NAME,title,description,url,locale:OG_LOCALE[lang],...(indexable?{alternateLocale:INDEXABLE.filter(l=>l!==lang).map(l=>OG_LOCALE[l])}:{}),images:[{url:image,alt:title}]},
  twitter:{card:'summary_large_image',title,description,images:[image]},
 };
}
