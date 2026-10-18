import {notFound} from 'next/navigation';
import {cards} from '@/lib/tarot';
import {Header,Footer} from '@/components/site-shell';
import {Inline} from '@/components/rich-text';
import {pageMetadata} from '@/lib/seo';
import {pageLang,localizedPath} from '@/lib/i18n';
import {content} from '@/lib/content';
import {localCard} from '@/lib/localize';
type Props={params:Promise<{lang:string;slug:string}>};
export async function generateMetadata({params}:Props){const lang=await pageLang(params);const {slug}=await params;const base=cards.find(x=>x.slug===slug);if(!base)return {};const C=content(lang);const c=localCard(C,base);return pageMetadata({path:`/card-meanings/${slug}`,lang,image:c.image,...C.meta.card(c.name,c.keyword)})}
export default async function CardPage({params}:Props){const lang=await pageLang(params);const {slug}=await params;const base=cards.find(x=>x.slug===slug);if(!base)notFound();const C=content(lang);const L=C.ui.library;const c=localCard(C,base);
 // The credit line's [link text] points to the About page.
 const credit=L.credit.replace(/\[([^\]]+)\](?!\()/,'[$1](/about)');
 return <><Header lang={lang}/><main className="article"><a href={localizedPath(lang,'/card-meanings')}>{L.all}</a><p className="eyebrow">{C.suits[c.suit as keyof typeof C.suits]} · {c.keyword}</p><h1>{c.name}</h1><img className="detail-art" src={c.image} alt={L.artAlt(c.name)}/><h2>{L.uprightInLove}</h2><p>{c.upright}</p><h2>{L.reversedInLove}</h2><p>{c.reversed}</p><h2>{L.askTitle}</h2><p>{L.ask(c.keyword)}</p><h2>{L.contextTitle}</h2><p>{L.context}</p><p>{L.reversedNote}</p><a href={localizedPath(lang,'/')}>{L.tryReading}</a><p style={{fontSize:13,clear:'both'}}><Inline text={credit} lang={lang}/></p></main><Footer lang={lang}/></>}
