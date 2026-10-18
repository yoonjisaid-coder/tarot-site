import CardDetails from '@/components/card-details';
import {cards} from '@/lib/tarot';
import {Header,Footer} from '@/components/site-shell';
import {pageMetadata} from '@/lib/seo';
import {pageLang} from '@/lib/i18n';
import {content} from '@/lib/content';
import type {SuitName} from '@/lib/content/types';
type Props={params:Promise<{lang:string}>};
const SUITS:SuitName[]=['Major Arcana','Wands','Cups','Swords','Pentacles'];
export async function generateMetadata({params}:Props){const lang=await pageLang(params);return pageMetadata({path:'/card-meanings',lang,...content(lang).meta.cards})}
export default async function Meanings({params}:Props){const lang=await pageLang(params);const C=content(lang);const L=C.ui.library;return <><Header lang={lang}/><main className="library"><span className="eyebrow">{L.eyebrow}</span><h1>{L.title}</h1><p className="library-intro">{L.intro}</p>{SUITS.map(suit=><section key={suit}><h2 style={{fontSize:29,margin:'32px 0 22px'}}>{C.suits[suit]}</h2><div className="card-grid">{cards.filter(c=>c.suit===suit).map(c=><CardDetails className="learn-card" card={c} lang={lang} key={c.id}><img src={c.image} alt={C.cards[c.id][0]} loading="lazy" width="160" height="270"/><h2>{C.cards[c.id][0]}</h2><p>{C.cards[c.id][1]}</p></CardDetails>)}</div></section>)}</main><Footer lang={lang}/></>}
