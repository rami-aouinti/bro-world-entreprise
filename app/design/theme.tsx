'use client';
import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from 'react';
import {ThemeProvider,createTheme} from '@mui/material/styles';
import {AppRouterCacheProvider} from '@mui/material-nextjs/v15-appRouter';
import {appearance,fontFamily} from './appearance';
type Mode='light'|'dark';
function contrast(hex:string){const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]>.179?'#000000':'#ffffff'}

const ThemeMode=createContext<{mode:Mode;toggle:()=>void}>({mode:'light',toggle:()=>{}});
export function useCorporateTheme(){return useContext(ThemeMode)}
export function CorporateTheme({children}:{children:ReactNode}){
 const [mode,setMode]=useState<Mode>('light');
 useEffect(()=>{let stored:string|null=null;try{stored=localStorage.getItem('bw-theme')}catch{};setMode(stored==='light'||stored==='dark'?stored:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')},[]);
 useEffect(()=>{document.documentElement.dataset.theme=mode;const root=document.documentElement;root.style.setProperty('--accent',mode==='light'?appearance.primary:appearance.darkPrimary);root.style.setProperty('--accent2',mode==='light'?appearance.secondary:appearance.darkSecondary);root.style.setProperty('--brand-primary',mode==='light'?appearance.primary:appearance.darkPrimary);root.style.setProperty('--brand-secondary',mode==='light'?appearance.secondary:appearance.darkSecondary);root.style.setProperty('--on-accent',contrast(mode==='light'?appearance.primary:appearance.darkPrimary));root.style.setProperty('--brand-radius',appearance.radius+'px');root.style.setProperty('--brand-font',fontFamily(appearance.font))},[mode]);
 const theme=useMemo(()=>createTheme({palette:{mode,primary:{main:mode==='light'?appearance.primary:appearance.darkPrimary,contrastText:contrast(mode==='light'?appearance.primary:appearance.darkPrimary)},secondary:{main:mode==='light'?appearance.secondary:appearance.darkSecondary,contrastText:contrast(mode==='light'?appearance.secondary:appearance.darkSecondary)},background:{default:mode==='light'?'#f4f6fa':'#101827',paper:mode==='light'?'#ffffff':'#192438'},text:{primary:mode==='light'?'#17243c':'#f0f5ff',secondary:mode==='light'?'#52647c':'#a9bad1'}},shape:{borderRadius:appearance.radius},typography:{fontFamily:fontFamily(appearance.font),button:{textTransform:'none',fontWeight:700}},components:{MuiButton:{defaultProps:{disableElevation:true},styleOverrides:{root:{borderRadius:appearance.radius}}},MuiIconButton:{styleOverrides:{root:{borderRadius:appearance.radius}}},MuiCard:{styleOverrides:{root:{borderRadius:appearance.radius+8}}}}}),[mode]);
 function toggle(){const next=mode==='light'?'dark':'light';setMode(next);try{localStorage.setItem('bw-theme',next)}catch{}}
 return <AppRouterCacheProvider><ThemeMode.Provider value={{mode,toggle}}><ThemeProvider theme={theme}>{children}</ThemeProvider></ThemeMode.Provider></AppRouterCacheProvider>
}
