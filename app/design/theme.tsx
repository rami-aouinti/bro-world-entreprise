'use client';
import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from 'react';
import {ThemeProvider,createTheme} from '@mui/material/styles';
import {AppRouterCacheProvider} from '@mui/material-nextjs/v15-appRouter';
type Mode='light'|'dark';
const ThemeMode=createContext<{mode:Mode;toggle:()=>void}>({mode:'light',toggle:()=>{}});
export function useCorporateTheme(){return useContext(ThemeMode)}
export function CorporateTheme({children}:{children:ReactNode}){
 const [mode,setMode]=useState<Mode>('light');
 useEffect(()=>{let stored:string|null=null;try{stored=localStorage.getItem('bw-theme')}catch{};setMode(stored==='light'||stored==='dark'?stored:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')},[]);
 useEffect(()=>{document.documentElement.dataset.theme=mode},[mode]);
 const theme=useMemo(()=>createTheme({palette:{mode,primary:{main:mode==='light'?'#185bd0':'#8ab7ff'},secondary:{main:mode==='light'?'#007d83':'#76e2d4'},background:{default:mode==='light'?'#f4f6fa':'#101827',paper:mode==='light'?'#ffffff':'#192438'},text:{primary:mode==='light'?'#17243c':'#f0f5ff',secondary:mode==='light'?'#52647c':'#a9bad1'}},shape:{borderRadius:12},typography:{fontFamily:'system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',button:{textTransform:'none',fontWeight:700}},components:{MuiButton:{defaultProps:{disableElevation:true},styleOverrides:{root:{borderRadius:12}}},MuiIconButton:{styleOverrides:{root:{borderRadius:12}}},MuiCard:{styleOverrides:{root:{borderRadius:20}}}}}),[mode]);
 function toggle(){const next=mode==='light'?'dark':'light';setMode(next);try{localStorage.setItem('bw-theme',next)}catch{}}
 return <AppRouterCacheProvider><ThemeMode.Provider value={{mode,toggle}}><ThemeProvider theme={theme}>{children}</ThemeProvider></ThemeMode.Provider></AppRouterCacheProvider>
}
