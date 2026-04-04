import { useCreatePost } from "../hooks/usePost";
import { useState } from "react";

const PostForm = () => {
    const [title, setTitle] = useState  ("");
    const [body, setBody] = useState  ("");

    const {
        mutate,      // déclenche la mutation
        isPending,   // true pendant la requête
        isSuccess,   // true si succès
        isError,     // true si erreur
        error,       // l'erreur si isError
    } = useCreatePost();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        mutate({title, body, userId: 1});
    }
    // @ts-ignore
    return (
        <form onSubmit={handleSubmit}>
            <h3> Create a post</h3>
            <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Titre"
                style={{ display: 'block', width: '100%', marginBottom: 8, padding: 8, borderRadius: 6, border: '1px solid #e5e7eb' }}
            />
            <textarea
                value={body}
                onChange={e => setBody(e.target.value)}
                placeholder="Contenu"
                style={{ display: 'block', width: '100%', marginBottom: 8, padding: 8, borderRadius: 6, border: '1px solid #e5e7eb' }}
            />

            <button
                type="submit"
                disabled={isPending}
                style={{ padding: '8px 16px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' }}
            >
                {isPending ? 'Envoi...' : 'Créer'}
            </button>

            {isSuccess && <p style={{ color: 'green', marginTop: 8 }}>✅ Post créé !</p>}
            {isError && <p style={{ color: 'red',   marginTop: 8 }}>❌ {(error ).message}</p>}
        </form>
    )
}