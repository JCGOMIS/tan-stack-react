import React, {useEffect, useState} from 'react';
import logo from './logo.svg';
import './App.css';
import {useCreatePost, usePost} from "./hooks/usePost";
import {PostItem} from './PostItem';

 export interface Post{
  id:number,
  title:string,
  body:string,
  userId:number,
}
const App =()=> {
    const [title, setTitle] = useState('')

    const { data, isLoading, isError, error } = usePost()
    const createMutation = useCreatePost()

    const handleCreate = () => {
        if (!title.trim()) return

        // ✅ .mutate() déclenche l'appel API
        createMutation.mutate(
            { title, body: 'Nouveau post', userId: 1 },
            { onSuccess: () => setTitle('') }  // reset champ après succès
        )
    }

    return (
        <div style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'sans-serif' }}>
            <h2>LIST OF POSTS </h2> //Posts — useMutation

            {/* Formulaire POST */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
                <input
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Titre du nouveau post..."
                    style={{ flex: 1, padding: '8px 12px', borderRadius: 8,
                        border: '1px solid #d1d5db', fontSize: 14 }}
                />
                <button
                    onClick={handleCreate}
                    disabled={createMutation.isPending}
                    style={{ padding: '8px 16px', borderRadius: 8, border: 'none',
                        background: '#16a34a', color: '#fff', cursor: 'pointer' }}
                >
                    {createMutation.isPending ? 'Création...' : '+ Créer'}
                </button>
            </div>

            {/* États */}
            {isLoading && <p>⏳ Chargement...</p>}
            {isError   && <p style={{ color: 'red' }}>Erreur : {(error as Error).message}</p>}

            {/* Liste */}
            <ul style={{ padding: 0 }}>
                {data?.map(post => (
                    <PostItem key={post.id} post={post} />
                ))}
            </ul>
        </div>
    )
}

export default App;
