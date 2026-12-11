'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {Alert,Button,Card,CardContent,Checkbox,FormControlLabel,MenuItem,Stack,TextField} from '@mui/material';
import {localizedPath,type Locale} from '../i18n';
import Link from 'next/link';
import {legalCopy} from '../legal/copy';
import {solutions} from '../solutions/catalog';
import {contactCopy} from './copy';
import {contactExperience} from './experience-copy';
export function ContactForm({locale}:{locale:Locale}){
 const t=contactCopy[locale],c=contactExperience[locale];
 const [busy,setBusy]=useState(false),[result,setResult]=useState<'success'|'error'|'disabled'|'limited'|'invalid'|null>(null),[kind,setKind]=useState('contact'),[product,setProduct]=useState(''),[message,setMessage]=useState('');
 const pending=useRef(false);
 useEffect(()=>{const q=new URLSearchParams(window.location.search);setKind(q.get('kind')==='demo'?'demo':'contact');const p=q.get('product');setProduct(solutions.some(s=>s.id===p)?p!:'')},[]);
 const selected=solutions.find(s=>s.id===product);
 const prefix=selected?'['+c.topic+': Bro World '+selected.name+']\n':'';
 const limit=4000-prefix.length;
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(pending.current)return;const form=e.currentTarget,d=new FormData(form);if(!message.trim()||message.length>limit){setResult('invalid');return}pending.current=true;setBusy(true);setResult(null);try{const r=await fetch('/api/v1/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:d.get('name'),email:d.get('email'),message:prefix+message.trim(),kind,website:d.get('website'),locale,privacyAcknowledged:d.get('privacy')==='on'})});if(r.status===503){setResult('disabled');return}if(r.status===429){setResult('limited');return}if(r.status===400||r.status===422){setResult('invalid');return}if(r.status!==202)throw Error('Submission failed');setResult('success');form.reset();setMessage('');setKind('contact');setProduct('')}catch{setResult('error')}finally{pending.current=false;setBusy(false)}}
 return <Card className="contact-form-card" variant="outlined"><CardContent><h2>{c.form}</h2><Stack component="form" spacing={2.5} onSubmit={submit} id="contact-form" aria-busy={busy}>{result&&<Alert severity={result==='success'?'success':result==='disabled'?'info':'error'}>{result==='limited'||result==='invalid'||result==='success'?c[result]:t[result]}</Alert>}
 <TextField name="kind" select label={t.kind} value={kind} onChange={e=>setKind(e.target.value)} disabled={busy}><MenuItem value="contact">{t.contact}</MenuItem><MenuItem value="demo">{t.demo}</MenuItem></TextField>
 <TextField name="product" select label={c.product} value={product} onChange={e=>setProduct(e.target.value)} disabled={busy}><MenuItem value="">{c.none}</MenuItem>{solutions.map(s=><MenuItem key={s.id} value={s.id}>Bro World {s.name}</MenuItem>)}</TextField>
 <TextField name="name" label={t.name} required autoComplete="name" disabled={busy} slotProps={{htmlInput:{maxLength:120}}}/><TextField name="email" label={t.email} type="email" required autoComplete="email" disabled={busy} slotProps={{htmlInput:{maxLength:254}}}/>
 <TextField name="message" label={t.message} required multiline minRows={5} value={message} onChange={e=>setMessage(e.target.value)} disabled={busy} error={message.length>limit} helperText={c.hint+' · '+message.length+'/'+limit} slotProps={{htmlInput:{maxLength:limit}}}/>
 <div aria-hidden="true" style={{position:'absolute',left:-10000}}><input name="website" tabIndex={-1} autoComplete="off"/></div><FormControlLabel label={t.privacy} control={<Checkbox name="privacy" required disabled={busy}/>}/><Link className="bw-text-link" href={localizedPath(locale,"/privacy/")}>{legalCopy[locale].privacy}</Link><Button type="submit" variant="contained" size="large" disabled={busy||message.length>limit}>{busy?c.sending:t.send}</Button></Stack></CardContent></Card>
}
