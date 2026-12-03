import Link from "next/link"

interface PostPageProps{
    params:Promise<({id:string})>

}


export default async function PostPage({params}:PostPageProps) {
    const{id} = await params
    return(
        <div>
            <p style={{display:'flex', gap:20}}>
                Post№{id}
                <Link href={`/blog/${id}/comments/`}>Комменты</Link>
                <Link href={"/blog"}>Назад</Link>
            </p>
        </div>
    )
}