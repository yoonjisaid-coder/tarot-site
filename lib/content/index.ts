// Content packs by language. Small enough to load together; the larger engine packs load per language (lib/engine/load.ts).
import type {Lang} from '../i18n';
import type {SiteContent} from './types';
import {en} from './en';
import {ko} from './ko';
import {ja} from './ja';
const PACKS:Partial<Record<Lang,SiteContent>>={en,ko,ja};
export function content(lang:Lang):SiteContent{return PACKS[lang]??en}
