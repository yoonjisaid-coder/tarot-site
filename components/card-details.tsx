'use client';
import {useState,useEffect,type ReactNode} from 'react';
import {Dialog,DialogTrigger,DialogContent,DialogTitle,DialogDescription,DialogClose} from './ui/dialog';
import {X} from 'lucide-react';
import type {Card} from '@/lib/tarot';
import type {Lang} from '@/lib/i18n';
import {content} from '@/lib/content';
import {localCard,cardScene} from '@/lib/localize';
// The open modal owns a same-URL history entry, so the browser back button closes it instead of leaving the reading.
export default function CardDetails({card:base,lang,children,className='learn-link'}:{card:Card;lang:Lang;children:ReactNode;className?:string}){
 const [open,setOpen]=useState(false);const C=content(lang);const M=C.ui.modal;const card=localCard(C,base);
 useEffect(()=>{if(!open)return;const onPop=()=>setOpen(false);window.addEventListener('popstate',onPop);return()=>window.removeEventListener('popstate',onPop)},[open]);
 function change(next:boolean){if(next){window.history.pushState({...window.history.state,untoldModal:true},'');setOpen(true)}else if(window.history.state?.untoldModal)window.history.back();else setOpen(false)}
 return <Dialog open={open} onOpenChange={change}><DialogTrigger asChild><button type="button" className={className}>{children}</button></DialogTrigger><DialogContent className="card-detail-dialog" showCloseButton={false}><DialogClose className="detail-close" aria-label={M.close}><X size={22}/></DialogClose><div className="card-detail-scroll"><DialogTitle>{card.name}</DialogTitle><DialogDescription>{card.keyword} · {M.meaning}</DialogDescription><img className="modal-card-art" src={card.image} alt={card.name}/><h3>{M.scene}</h3><p>{cardScene(C,card.id)}</p><h3>{M.upright}</h3><p>{card.upright}</p><h3>{M.reversed}</h3><p>{card.reversed}</p><p>{M.note}</p></div></DialogContent></Dialog>
}
