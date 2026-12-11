'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {Alert,Box,Button,Card,CardContent,Chip,FormControlLabel,MenuItem,Stack,Switch,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,TextField,Typography} from '@mui/material';
import {AdminFrame,type AdminSection} from './admin-frame';
import {AdminOverview} from './admin-overview';
import {SolutionsStudio,type Content} from './solutions-studio';
import {MediaManager} from './media-manager';
import {oidcConfig,startOidc,finishOidc,endOidc} from './oidc';
import {PublicationCenter} from './publication-center';
import {OperationsCenter} from './operations-center';
import {SecurityCenter} from './security-center';
import {NotificationCenter} from './notification-center';
import {BusinessIntegrationCenter} from './business-integration-center';
import {LeadInbox} from './lead-inbox';
import {SeoCenter} from './seo-center';
import {NavigationStudio} from './navigation-studio';
import {TranslationCenter} from './translation-center';
import {ShowcaseManager} from './showcase-manager';
import {DocumentationManager} from './documentation-manager';
import {BlogManager} from './blog-manager';
import {PageBuilder} from './page-builder';
import {BrandManager} from './brand-manager';
import {AppearanceStudio} from './appearance-studio';
export function AdminDashboard(){
 const [token,setToken]=useState(''),[connected,setConnected]=useState(false),[items,setItems]=useState<Content[]>([]),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const [section,setSection]=useState<AdminSection>('overview');
 const [oidc,setOidc]=useState<Awaited<ReturnType<typeof oidcConfig>>|null>(null);const initialized=useRef(false);
 useEffect(()=>{if(initialized.current)return;initialized.current=true;oidcConfig().then(async c=>{setOidc(c);const access=await finishOidc(c);if(access){setToken(access);await load(access)}}).catch(e=>{if(location.search||e.message!=='OIDC unavailable')setError(e.message)})},[]);
 const endpoint='/api/admin/solutions';
 async function api(path:string,options:RequestInit={},credential=token){const response=await fetch(endpoint+path,{...options,cache:'no-store',headers:{Authorization:'Bearer '+credential,'Content-Type':'application/json'}});if(!response.ok)throw new Error('CMS request failed ('+response.status+')');return response.json()}
 async function load(credential=token){setBusy(true);setError('');try{const data=await api('',{},credential);setItems(data.items);setConnected(true)}catch(e){setError(e instanceof Error?e.message:'Request failed');setConnected(false)}finally{setBusy(false)}}
 async function save(draft:Content){await api(draft.id?'/'+draft.id:'',{method:draft.id?'PUT':'POST',body:JSON.stringify(draft)});const data=await api('');setItems(data.items)}
 async function logout(global=false){if(token==='session'){try{await endOidc(global)}catch{setError('Session logout failed. Please retry.');return}}setToken('');setSection('overview');setConnected(false);setItems([]);setError('')}
 return <AdminFrame section={section} onSection={setSection} connected={connected} oidcSession={token==='session'} onLogout={global=>void logout(global)}>{error&&<Alert severity="error" sx={{mt:2}}>{error}</Alert>}{!connected?<Card className="admin-login-card"><CardContent><Stack spacing={2} component="form" onSubmit={e=>{e.preventDefault();void load()}}><Typography variant="h4" fontWeight={800}>Welcome back</Typography><Typography color="text.secondary">Sign in to manage your Enterprise website.</Typography>{oidc?.enabled&&<Button variant="contained" onClick={()=>void startOidc(oidc).catch(e=>setError(e.message))}>Sign in with Keycloak</Button>}<Alert severity="info">Use your individual operator-issued access token only if you cannot sign in with Keycloak.</Alert><TextField label="Individual access token" type="password" autoComplete="off" value={token} onChange={e=>setToken(e.target.value)} required/><Button type="submit" variant="contained" disabled={busy||token.length!==64}>Connect</Button></Stack></CardContent></Card>:section==='overview'?<AdminOverview items={items} busy={busy} onSection={setSection} onRefresh={()=>void load()}/>:section==='media'?<MediaManager token={token}/>:section==='appearance'?<AppearanceStudio token={token}/>:section==='brand'?<BrandManager token={token}/>:section==='translations'?<TranslationCenter token={token} onSection={setSection}/>:section==='showcase'?<ShowcaseManager token={token}/>:section==='documentation'?<DocumentationManager token={token}/>:section==='blog'?<BlogManager token={token}/>:section==='pages'?<PageBuilder token={token}/>:section==='navigation'?<NavigationStudio token={token}/>:section==='seo'?<SeoCenter token={token} onSection={setSection}/>:section==='business-integrations'?<BusinessIntegrationCenter token={token} onSection={setSection}/>:section==='leads'?<LeadInbox token={token}/>:section==='notifications'?<NotificationCenter token={token}/>:section==='security'?<SecurityCenter token={token} onRevoked={()=>void logout()}/>:section==='publishing'?<PublicationCenter token={token}/>:section==='operations'?<OperationsCenter token={token}/>:<SolutionsStudio items={items} onSave={save}/>}</AdminFrame>
}
