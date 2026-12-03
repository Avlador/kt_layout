import Link from "next/link"

interface Course{
    id:string,
    title:string,

}

export default function CoursesPage(){

const curse: Course[]= [
    {id:'1', title:'Next.js'},
    {id:'2', title:'React'},
    {id:'3', title:'TypeScript'}

]

return(
    <div>
        <h1>Курсы</h1>
        <ul>{curse.map((curs)=>(
            <li key={curs.id}>
                <Link href={`/courses/${curs.id}`}>{curs.title}</Link>
            </li>
        ))}</ul>
    </div>
)
}