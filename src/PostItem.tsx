import {Post} from "./App";

type PostItemProps = {
    post: Post
}

export const PostItem = ({post}: PostItemProps) =>{

    return(
        <li style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: '10px 14px', marginBottom: 8, listStyle: 'none' }}>
            <span style={{ fontSize: 11, color: '#6b7280' }}>#{post.id} · userId: {post.userId}</span>
            <p style={{ fontWeight: 600, margin: '4px 0' }}>{post.title}</p>
            <p style={{ fontSize: 13, color: '#6b7280' }}>{post.body}</p>
        </li>
    )

}