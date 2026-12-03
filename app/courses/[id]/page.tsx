import Link from "next/link"

interface CoursePageProps{
    params:Promise<{id:string}>
}

export default async function CourseFunc({params}:CoursePageProps){
    const{id} = await params
    return(
        <div>
            <h1>Course {id}</h1>
            <Link href='/courses'>Назад</Link>
        </div>
    )
}