import Link from "next/link";
import BlogPage from "../../page";
interface CommentProps {params:Promise<{id:string}>}


export default async function Comment({params}:CommentProps){
    const {id} = await params
    const comments = [
        {id:1, title: 'nice'},
        {id:2, title: 'nic'},
        {id:3, title: 'ni'}

    ]
    return(
        <div>
            <h1>Comment</h1>
            
            <ul>{comments.map((comment)=>(
                <li key={comment.id}>
                    <Link href={`/blog/${id}/comments/${comment.id}`}>{comment.id}: {comment.title}</Link>
                </li>
            ))}</ul>
        </div>
    )}