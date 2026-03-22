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