import {notFound} from 'next/navigation';
// Any other path inside a language is a 404 rendered by app/[lang]/not-found.tsx.
export default function CatchAll(){notFound()}
