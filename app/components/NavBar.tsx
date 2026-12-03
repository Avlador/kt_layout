'use client'

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import type { CSSProperties } from "react"

export default function NavBar(){
    const pathname = usePathname();
    const router = useRouter();
    const linkStyle = (href: string): CSSProperties =>{
        const isActive = pathname === href
        const style ={
            fontWeight: isActive ? 'bold' : 'normal',
            textDecoration: isActive ? 'underline': 'none'
        }
        return style
    }
    return(
        <nav style={{display:'flex', gap:'16px', padding:'16px', alignItems:'center', borderBottom:'1px solid #d1d5db'}}>
            <Link href='/' style={linkStyle('/')}>Главная</Link>
            <Link href='/about' style={linkStyle('/about')} >О нас</Link>
            <Link href='/blog' style={linkStyle('/blog')}>Блог</Link>
            <Link href='/courses' style={linkStyle('/courses')}>Курсы</Link>
            <button onClick={()=>router.push('/about')} style={{border:'1px solid #6b7280', padding:'4px 10px'}}>Перейти к О нас</button>

        </nav>
    )
}