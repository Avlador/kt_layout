'use client'
import { useEffect,type ReactNode} from"react"

interface BlogTemplateProps{
children:ReactNode
}
export default function BlogTemplate({children}:BlogTemplateProps){
    useEffect(()=>{
        console.log('BlogTemplate смонтирован заново');
        
    }, [])
    return(
        <div>
            <input type="text" placeholder="Текст в template" />
            {children}
        </div>
    )
}