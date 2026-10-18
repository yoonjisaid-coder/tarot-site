import {Header,Footer} from '@/components/site-shell';
import {Blocks} from '@/components/rich-text';
import {pageMetadata} from '@/lib/seo';
import {pageLang} from '@/lib/i18n';
import {content} from '@/lib/content';
type Props={params:Promise<{lang:string}>};
export async function generateMetadata({params}:Props){const lang=await pageLang(params);return pageMetadata({path:'/privacy',lang,...content(lang).meta.privacy})}
export default async function Privacy({params}:Props){const lang=await pageLang(params);const P=content(lang).pages.privacy;return <><Header lang={lang}/><main className="article"><span className="eyebrow">{P.eyebrow}</span><h1>{P.title}</h1><Blocks blocks={P.blocks} lang={lang}/></main><Footer lang={lang}/></>}
