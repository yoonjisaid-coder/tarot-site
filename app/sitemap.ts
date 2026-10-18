import type {MetadataRoute} from 'next';
import {SITE_URL,hreflangFor} from '@/lib/seo';
import {INDEXABLE,localizedPath} from '@/lib/i18n';
import {cards} from '@/lib/tarot';
import {QUESTIONS} from '@/lib/questions';

// Every public page in each reviewed (indexable) language, each listing the others as hreflang alternates.
// Languages still under review are noindex and left out. Old question ids are left out: they canonicalise
// to the current question page.
export default function sitemap():MetadataRoute.Sitemap{
 const paths=['/','/card-meanings',...cards.map(c=>`/card-meanings/${c.slug}`),...QUESTIONS.map(q=>`/reading/${q.id}`),'/fortune-cookie','/about','/privacy'];
 return paths.flatMap(path=>{
  const languages=hreflangFor(path);
  return INDEXABLE.map(lang=>({url:SITE_URL+localizedPath(lang,path),alternates:{languages}}));
 });
}
