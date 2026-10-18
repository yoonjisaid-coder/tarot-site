import {headers} from 'next/headers';
import {Header,Footer} from '@/components/site-shell';
import {langFromSegment,localizedPath,type Lang} from '@/lib/i18n';
import {content} from '@/lib/content';
// The proxy tells the 404 page which language the missing URL was in (x-untold-lang); English otherwise.
export default async function NotFound(){const lang:Lang=langFromSegment((await headers()).get('x-untold-lang')??'en')??'en';const N=content(lang).ui.notFound;return <><Header lang={lang}/><main className="article"><h1>{N.title}</h1><p>{N.text}</p><a href={localizedPath(lang,'/')}>{N.back}</a></main><Footer lang={lang}/></>}
