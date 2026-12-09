import { ja, listSections } from './ja';
import { en } from './en';
import type { Lang } from '../config/site';
export { listSections };
export const getT = (lang: Lang) => (lang === 'en' ? en : ja);
