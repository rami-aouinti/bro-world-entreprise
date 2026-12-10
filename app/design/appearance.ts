import settings from '../generated/appearance.json';
export type Appearance={primary:string;secondary:string;darkPrimary:string;darkSecondary:string;radius:number;font:string;brand:string};
export const appearance:Appearance=settings;
export const fontFamily=(font:string)=>font==='serif'?'Georgia, serif':font==='sans'?'Arial, sans-serif':'system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';
