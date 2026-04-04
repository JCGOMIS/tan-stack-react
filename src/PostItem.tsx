import {Post} from "./App";
import {useState} from "react";
import {useDeletePost, useUpdatePost} from "./hooks/usePost";

type PostItemProps = {
    post: Post
}

export const PostItem = ({post}: PostItemProps) =>{

    const [editing, setEditing] = useState(false);
    const[title, setTitle] = useState(post.title);

    const { mutate: update, isPending: isUpdating } = useUpdatePost()
    const { mutate: remove, isPending: isDeleting } = useDeletePost()

    const handleUpdate = () => {
        update({...post, title});
    }

    return(
        <li style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: '10px 14px', marginBottom: 8, listStyle: 'none' }}>
            {editing ? (
                // Mode édition
                <div style={{ display: 'flex', gap: 8 }}>
                    <input
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        style={{ flex: 1, padding: 6, borderRadius: 6, border: '1px solid #e5e7eb' }}
                    />
                    <button onClick={handleUpdate} disabled={isUpdating}
                            style={{ padding: '4px 10px', background: '#16a34a', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
                        {isUpdating ? '...' : '✅'}
                    </button>
                    <button onClick={() => setEditing(false)}
                            style={{ padding: '4px 10px', background: '#6b7280', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
                        ✕
                    </button>
                </div>
            ) : (
                // Mode lecture
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <span style={{ fontSize: 11, color: '#6b7280' }}>#{post.id}</span>
                        <p style={{ fontWeight: 600, margin: '2px 0' }}>{title}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                        <button onClick={() => setEditing(true)}
                                style={{ padding: '4px 10px', background: '#f3f4f6', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
                            ✏️
                        </button>
                        <button onClick={() => remove(post.id)} disabled={isDeleting}
                                style={{ padding: '4px 10px', background: '#fef2f2', border: 'none', borderRadius: 6, cursor: 'pointer', color: '#dc2626' }}>
                            {isDeleting ? '...' : '🗑️'}
                        </button>
                    </div>
                </div>
            )}

        </li>
    )

}