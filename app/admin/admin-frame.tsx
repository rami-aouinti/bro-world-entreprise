'use client';
import {useEffect,useState,type ReactNode} from 'react';
import {Button,IconButton,Tooltip,Typography} from '@mui/material';
import DashboardOutlined from '@mui/icons-material/DashboardOutlined';
import Inventory2Outlined from '@mui/icons-material/Inventory2Outlined';
import PermMediaOutlined from '@mui/icons-material/PermMediaOutlined';
import PaletteOutlined from '@mui/icons-material/PaletteOutlined';
import BrandingWatermarkOutlined from '@mui/icons-material/BrandingWatermarkOutlined';
import ArticleOutlined from '@mui/icons-material/ArticleOutlined';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import InsightsOutlined from '@mui/icons-material/InsightsOutlined';
import MailOutline from '@mui/icons-material/MailOutline';
import NotificationsOutlined from '@mui/icons-material/NotificationsOutlined';
import ShieldOutlined from '@mui/icons-material/ShieldOutlined';
import SettingsOutlined from '@mui/icons-material/SettingsOutlined';
import RocketLaunchOutlined from '@mui/icons-material/RocketLaunchOutlined';
import LogoutOutlined from '@mui/icons-material/LogoutOutlined';
import MenuOutlined from '@mui/icons-material/MenuOutlined';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import OpenInNewOutlined from '@mui/icons-material/OpenInNewOutlined';
import {useCorporateTheme} from '../design/theme';
import {BrandLogo} from '../design/brand-visual';
import {appearance} from '../design/appearance';
export type AdminSection='overview'|'business-integrations'|'translations'|'showcase'|'documentation'|'blog'|'content'|'media'|'appearance'|'brand'|'pages'|'navigation'|'seo'|'leads'|'notifications'|'security'|'operations'|'publishing';
const groups=[{title:'Workspace',items:[['overview','Overview',DashboardOutlined],['content','Solutions',Inventory2Outlined],['pages','Page builder',ArticleOutlined],['blog','Blog manager',ArticleOutlined],['documentation','Documentation manager',ArticleOutlined],['translations','Translation center',ArticleOutlined],['media','Media library',PermMediaOutlined],['showcase','Product showcase',PermMediaOutlined]]},{title:'Website',items:[['appearance','Appearance',PaletteOutlined],['brand','Brand manager',BrandingWatermarkOutlined],['navigation','Navigation',AccountTreeOutlined],['seo','SEO & Analytics',InsightsOutlined],['publishing','Publishing center',RocketLaunchOutlined]]},{title:'Management',items:[['leads','Contact inbox',MailOutline],['business-integrations','Business integrations',AccountTreeOutlined],['notifications','Notifications',NotificationsOutlined],['security','Security & identity',ShieldOutlined],['operations','Operations',SettingsOutlined]]}] as const;
export function AdminFrame({section,onSection,connected,oidcSession,onLogout,children}:{section:AdminSection;onSection:(s:AdminSection)=>void;connected:boolean;oidcSession:boolean;onLogout:(global?:boolean)=>void;children:ReactNode}){
 const [open,setOpen]=useState(false);const {mode,toggle}=useCorporateTheme();
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[]);
 const title=groups.flatMap(g=>[...g.items]).find(i=>i[0]===section)?.[1]??'Overview';
 if(!connected)return <main id="main" className="admin-login"><div className="admin-login-top"><a href="/" className="admin-brand"><span className="admin-brand-mark"><BrandLogo/></span><span>{appearance.brand}<small>Enterprise CMS</small></span></a><Tooltip title="Toggle color mode"><IconButton onClick={toggle} aria-label="Toggle color mode">{mode==='dark'?<LightModeOutlined/>:<DarkModeOutlined/>}</IconButton></Tooltip></div><div className="admin-login-body">{children}</div></main>;
 return <main id="main" className="admin-shell">{open&&<button className="admin-overlay" aria-label="Close navigation" onClick={()=>setOpen(false)}/>}<aside className={'admin-sidebar'+(open?' is-open':'')} id="admin-navigation" aria-label="Administration navigation"><div className="admin-sidebar-brand"><button className="admin-brand" onClick={()=>{onSection('overview');setOpen(false)}}><span className="admin-brand-mark"><BrandLogo/></span><span>{appearance.brand}<small>Enterprise CMS</small></span></button><IconButton className="admin-mobile-close" aria-label="Close navigation" onClick={()=>setOpen(false)}><CloseOutlined/></IconButton></div><nav className="admin-nav">{groups.map(g=><div className="admin-nav-group" key={g.title}><div className="admin-nav-label">{g.title}</div>{g.items.map(([id,label,Icon])=><button key={id} className={'admin-nav-item'+(section===id?' is-active':'')} aria-current={section===id?'page':undefined} onClick={()=>{onSection(id);setOpen(false);window.scrollTo({top:0,behavior:'instant'})}}><Icon fontSize="small"/><span>{label}</span></button>)}</div>)}</nav><div className="admin-sidebar-bottom"><a href="/" className="admin-nav-item"><OpenInNewOutlined fontSize="small"/>Public website</a><button className="admin-nav-item" onClick={()=>onLogout()}><LogoutOutlined fontSize="small"/>Disconnect</button>{oidcSession&&<button className="admin-nav-item admin-sso-logout" onClick={()=>onLogout(true)}>Sign out of Enterprise SSO</button>}</div></aside><div className="admin-workspace"><header className="admin-topbar"><div className="admin-topbar-leading"><IconButton className="admin-mobile-menu" aria-label="Open navigation" aria-expanded={open} aria-controls="admin-navigation" onClick={()=>setOpen(true)}><MenuOutlined/></IconButton><span className="admin-topbar-logo" aria-hidden="true"><BrandLogo/></span><div><span className="admin-breadcrumb">Enterprise / Workspace</span><Typography fontWeight={750}>{title}</Typography></div></div><div className="admin-topbar-actions"><Tooltip title="Toggle color mode"><IconButton aria-label="Toggle color mode" onClick={toggle}>{mode==='dark'?<LightModeOutlined/>:<DarkModeOutlined/>}</IconButton></Tooltip><Tooltip title="Open public website"><IconButton component="a" href="/" target="_blank" rel="noopener noreferrer" aria-label="Open public website"><OpenInNewOutlined/></IconButton></Tooltip><Button size="small" variant="outlined" onClick={()=>onSection('security')}>Account</Button></div></header><div className="admin-content">{children}</div></div></main>
}
