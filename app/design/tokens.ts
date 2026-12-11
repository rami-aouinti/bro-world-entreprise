export const foundations={
 light:{bg:'#f4f6fa',surface:'#ffffff',ink:'#17243c',muted:'#52647c',line:'#dce4ef',shadow:'0 12px 34px rgba(24,43,78,.08)'},
 dark:{bg:'#101827',surface:'#192438',ink:'#f0f5ff',muted:'#a9bad1',line:'#33445e',shadow:'0 12px 34px rgba(0,0,0,.24)'}
} as const;
export const space={xs:4,sm:8,md:12,lg:16,xl:24,section:64} as const;
export const contrast=(hex:string)=>{const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]>.179?'#000000':'#ffffff'};

export function luminance(hex:string){const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]}
export function contrastRatio(a:string,b:string){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
// Preserve brand colors for fills; choose readable foregrounds for public text.
export function readableAccent(accent:string,backgrounds:string[],fallback:string){return backgrounds.every(bg=>contrastRatio(accent,bg)>=4.5)?accent:fallback}
