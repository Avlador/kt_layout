import { ReactNode } from "react"

interface CursesProps{
    children:ReactNode
}

export default function Curses({children}:CursesProps){
return(
<div>
    <h1>Курсы</h1>
        <p>У нас много курсов и это круто</p>
    {children}
</div>)
}