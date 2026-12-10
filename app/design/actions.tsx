'use client';
import Button from '@mui/material/Button';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import Link from 'next/link';
export function CorporateAction({href,children,variant='contained'}:{href:string;children:React.ReactNode;variant?:'contained'|'outlined'}){
 return <Button component={Link} href={href} variant={variant} color="primary" size="large" endIcon={<ArrowOutwardRounded/>} sx={{px:2.5,py:1.4}}>{children}</Button>
}
