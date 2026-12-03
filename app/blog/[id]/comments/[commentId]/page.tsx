interface CommentsProps{
    params: Promise<{id:string, commentId:string}>
}

export default async function CommentsPage({params}:CommentsProps) {
const{id, commentId} = await params;
return(
    <div>
        <h1>
                PostId{id}, CommentId{commentId}
        </h1>
    </div>
)
    
}