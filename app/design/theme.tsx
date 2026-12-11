'use client';
import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from 'react';
import {ThemeProvider,createTheme} from '@mui/material/styles';
import {AppRouterCacheProvider} from '@mui/material-nextjs/v15-appRouter';
import {appearance,fontFamily} from './appearance';
import {foundations,contrast,readableAccent} from './tokens';
type Mode='light'|'dark';


const ThemeMode=createContext<{mode:Mode;toggle:()=>void}>({mode:'light',toggle:()=>{}});
export function useCorporateTheme(){return useContext(ThemeMode)}
export function CorporateTheme({children}:{children:ReactNode}){
 const [mode,setMode]=useState<Mode>('light');
 useEffect(()=>{let stored:string|null=null;try{stored=localStorage.getItem('bw-theme')}catch{};setMode(stored==='light'||stored==='dark'?stored:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')},[]);
 useEffect(()=>{document.documentElement.dataset.theme=mode;const root=document.documentElement;for(const [key,value] of Object.entries(foundations[mode]))root.style.setProperty('--'+key,value);root.style.setProperty('--accent',mode==='light'?appearance.primary:appearance.darkPrimary);root.style.setProperty('--accent2',mode==='light'?appearance.secondary:appearance.darkSecondary);root.style.setProperty('--brand-primary',mode==='light'?appearance.primary:appearance.darkPrimary);root.style.setProperty('--brand-secondary',mode==='light'?appearance.secondary:appearance.darkSecondary);root.style.setProperty('--on-accent',contrast(mode==='light'?appearance.primary:appearance.darkPrimary));root.style.setProperty('--accent-text',readableAccent(mode==='light'?appearance.primary:appearance.darkPrimary,[foundations[mode].bg,foundations[mode].surface],foundations[mode].ink));root.style.setProperty('--brand-radius',appearance.radius+'px');root.style.setProperty('--brand-font',fontFamily(appearance.font));root.style.colorScheme=mode},[mode]);
 const theme=useMemo(()=>createTheme({palette:{mode,primary:{main:mode==='light'?appearance.primary:appearance.darkPrimary,contrastText:contrast(mode==='light'?appearance.primary:appearance.darkPrimary)},secondary:{main:mode==='light'?appearance.secondary:appearance.darkSecondary,contrastText:contrast(mode==='light'?appearance.secondary:appearance.darkSecondary)},background:{default:foundations[mode].bg,paper:foundations[mode].surface},text:{primary:foundations[mode].ink,secondary:foundations[mode].muted},divider:foundations[mode].line},shape:{borderRadius:appearance.radius},typography:{fontFamily:fontFamily(appearance.font),button:{textTransform:'none',fontWeight:700},h4:{fontWeight:750,letterSpacing:'-.035em'},h5:{fontWeight:750,letterSpacing:'-.025em'},h6:{fontWeight:700,letterSpacing:'-.015em'}},components:{MuiButton:{defaultProps:{disableElevation:true},styleOverrides:{root:{borderRadius:appearance.radius}}},MuiIconButton:{styleOverrides:{root:{borderRadius:appearance.radius}}},MuiCard:{styleOverrides:{root:{borderRadius:appearance.radius+8}}}}}),[mode]);
 function toggle(){const next=mode==='light'?'dark':'light';setMode(next);try{localStorage.setItem('bw-theme',next)}catch{}}
 return <AppRouterCacheProvider><ThemeMode.Provider value={{mode,toggle}}><ThemeProvider theme={theme}>{children}</ThemeProvider></ThemeMode.Provider></AppRouterCacheProvider>
}
