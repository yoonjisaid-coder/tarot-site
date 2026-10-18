import ReadingRoom from '@/components/reading-room';
import {pageMetadata} from '@/lib/seo';
import {pageLang} from '@/lib/i18n';
import {content} from '@/lib/content';
type Props={params:Promise<{lang:string}>};
export async function generateMetadata({params}:Props){const lang=await pageLang(params);return pageMetadata({path:'/',lang,...content(lang).meta.home})}
export default async function Home({params}:Props){const lang=await pageLang(params);return <ReadingRoom lang={lang}/>}
