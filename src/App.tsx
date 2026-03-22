import React, {useEffect, useState} from 'react';
import logo from './logo.svg';
import './App.css';
import {usePost} from "./hooks/usePost";
import {PostItem} from './PostItem';

 export interface Post{
  id:number,
  title:string,
  body:string,
  userId:number,
}
const App =()=> {
   const [limit, setLimit] = useState(5)
  const {data, isLoading, isError,error, isFetching } = usePost(limit)
  // const [posts, setPosts] = React.useState<Post[]>([]);
  // const [loading, setLoading] = React.useState(true);
  // // @ts-ignore
  // const [error, setError] = React.useState<string | null>(false);

  // useEffect(()=>{
  //   const controller = new AbortController();
  //
  //   const fetchPosts = async () =>{
  //
  //     try{
  //       const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5",
  //           {signal: controller.signal}
  //       )
  //       if(!res.ok)throw new Error(`HTTP ${res.status}`)
  //
  //       const data: Post[] = await res.json()
  //       setPosts(data)
  //     }catch(err){
  //       if((err as Error).name !== 'AbortError')
  //         setError((err as Error).message)
  //
  //     }finally{
  //       setLoading(false);
  //     }
  //   }
  //   fetchPosts();
  //   return () => controller.abort();
  //
  // }, [])
  //
  // if(loading) return <p>Chargement...</p>
  // if (error)   return <p>Erreur : {error}</p>
  return (
      <div style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'sans-serif' }}>
        <h2>Posts - TanStack Query</h2>
        {/*  Selecteur limit*/}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {[3,5,10].map(n=>(
              <button key = {n}
                      onClick={()=>setLimit(n)}
                      style = {{
                        padding: '6px 14px', borderRadius: 8, border: 'none',
                        cursor: 'pointer',
                        background: limit === n ? '#2563eb' : '#f3f4f6',
                        color:      limit === n ? '#fff'    : '#374151',
                      }}>
                {n} posts
              </button>
          ))}
        </div>

        {/* Etats */}

        {isFetching && <p>Chargement....</p>}
        {isFetching && !isLoading && <p style = {{color: '#6b7280'}}>🔄 Mise à jour...</p>}
        {isError    && <p style={{ color: 'red' }}>Erreur : {(error as Error).message}</p>}

        <ul style={ {padding: 0}}>
          {data?.map(post =>
              <PostItem  key = {post.id} post={post} />
          )}
        </ul>
      </div>
  );
}

export default App;
