import {Post} from "../App";

const BASE_URL = 'https://jsonplaceholder.typicode.com'

// ✅ Fonction pure — séparation des responsabilités
export const fetchPosts = async (limit: number = 5): Promise<Post[]> => {

    const res = await fetch(`${BASE_URL}/posts?limit=${limit}`)

    if(!res.ok) throw new Error(`HTTP ${res.status}`)
    return res.json()
}
export const fetchPostById = async (id: number): Promise<Post> => {
    const res = await fetch(`${BASE_URL}/posts/${id}`)
    if(!res.ok) throw new Error(`HTTP ${res.status}`)
    return res.json()
}
//POST - Créer  un post
export const createPost = async(post: Omit<Post, 'id'>): Promise<Post> => {

    const res = await fetch(`${BASE_URL}/posts`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(post)
    })
    if(!res.ok) throw new Error(`HTTP ${res.status}`)
    return res.json()
}
//PUT - modifier un post existant
export const updatePost = async(post: Post): Promise<Post> => {
    const res = await fetch(`${BASE_URL}/posts/${post.id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(post)
    })
    if(!res.ok) throw new Error(`HTTP ${res.status}`)
    return res.json()
}
//DELETE
export const deletePost = async(id: number): Promise<void> => {
    const res = await fetch(`${BASE_URL}/posts/${id}`, {
        method: 'DELETE',
    })
    if(!res.ok) throw new Error(`HTTP ${res.status}`)

}