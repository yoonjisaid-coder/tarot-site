import Cookie from '@/components/fortune-cookie';
import {pageMetadata} from '@/lib/seo';
import {pageLang} from '@/lib/i18n';
import {content} from '@/lib/content';
type Props={params:Promise<{lang:string}>};
export async function generateMetadata({params}:Props){const lang=await pageLang(params);return pageMetadata({path:'/fortune-cookie',lang,...content(lang).meta.cookie})}
export default async function Page({params}:Props){return <Cookie lang={await pageLang(params)}/>}
