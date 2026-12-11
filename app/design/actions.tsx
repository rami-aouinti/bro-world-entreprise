'use client';
import Button from '@mui/material/Button';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import Link from 'next/link';
export function CorporateAction({href,children,variant='contained'}:{href:string;children:React.ReactNode;variant?:'contained'|'outlined'}){
 return <Button component={Link} href={href} variant={variant} color="primary" size="large" endIcon={<ArrowOutwardRounded/>} sx={{px:2.5,py:1.4,minHeight:44,maxWidth:'100%',minWidth:0,whiteSpace:'normal',overflowWrap:'anywhere',lineHeight:1.4,...(variant==='outlined'?{color:'var(--accent-text,var(--ink))',borderColor:'var(--line)','&:hover':{borderColor:'var(--accent)',backgroundColor:'transparent'}}:{})}}>{children}</Button>
}
