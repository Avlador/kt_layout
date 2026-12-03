import type {ReactNode} from 'react'



interface BlogLayoutProps{
  children: ReactNode;
}

export default function BlogLayout({children}:BlogLayoutProps){
    return(
    <section style={{border:'1px solid', borderColor:'#6b7280', padding:'16px', marginTop:'16px'}}>
        <h2>Раздел Блог</h2>
        <input type="text" placeholder='Текст в Layout' />
        <p>Этот блок сохраняется при переходах</p>
        {children}
    </section>
    )
}