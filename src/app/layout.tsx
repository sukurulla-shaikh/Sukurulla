import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import {Inter} from 'next/font/google';
const inter=Inter({subsets:['latin']});
import type {Metadata} from 'next';
export const metadata:Metadata={title:'Sukurulla Shaikh | .NET, AI, ERP & CRM',description:'Senior Software Developer in Navi Mumbai.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body className={inter.className}>{children}<Analytics /></body></html>}
