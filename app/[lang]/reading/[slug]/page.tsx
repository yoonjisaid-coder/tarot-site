import {notFound} from 'next/navigation';
import ReadingRoom from '@/components/reading-room';
import {pageMetadata} from '@/lib/seo';
import {pageLang} from '@/lib/i18n';
import {content} from '@/lib/content';
import {scenarioFor} from '@/lib/localize';
type Props={params:Promise<{lang:string;slug:string}>};
export async function generateMetadata({params}:Props){const lang=await pageLang(params);const {slug}=await params;const C=content(lang);const q=scenarioFor(C,slug);if(!q)return {};
 // Old question ids resolve to the current question; their canonical points at the current page.
 return pageMetadata({path:`/reading/${q.id}`,lang,title:C.meta.reading(q.title),description:q.focus})}
export default async function Reading({params}:Props){const lang=await pageLang(params);const {slug}=await params;if(!scenarioFor(content(lang),slug))notFound();return <ReadingRoom lang={lang} initialQuestion={slug}/>}
