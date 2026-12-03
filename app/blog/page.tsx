import Link from "next/link";

interface Post {
    id:string,
    title:string
}

export default function BlogPage(){
    const posts: Post[] = [
        {id:'1', title:'pres F'},
        {id:'2', title:'WW'},
        {id:'3', title:'eeeeeeeeeee'}
    ]
    return(
        <div>
            <h1>Блог</h1>
            <ul>{posts.map((post)=>(
                <li key={post.id}>
                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                </li>
            ))}</ul>
        </div>
    )
}