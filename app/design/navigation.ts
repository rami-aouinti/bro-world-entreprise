import snapshot from '../generated/navigation.json';
import defaults from '../../backend/resources/navigation.json';
import type {Locale} from '../i18n';
export type MenuLink={target:string;label:string};
export type Navigation={header:MenuLink[];footer:MenuLink[];products:string[];tagline:string;showGithub:boolean};
const overrides:Record<string,Navigation>=snapshot;
const baseline:Record<string,Navigation>=defaults;
export function navigation(locale:Locale):Navigation{return overrides[locale+'/navigation']??baseline[locale+'/navigation']}
