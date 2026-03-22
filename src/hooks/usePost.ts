import {useQuery} from "@tanstack/react-query";
import {fetchPosts, fetchPostById} from "../service/post.service";
// ✅ queryKey = clé de cache unique
export const usePost = (limit: number = 5) =>{
    return useQuery({
        queryKey: ['posts', limit],
        queryFn:()=>fetchPosts(limit),
    })
}
export const usePostById     = (id: number) => {
    return useQuery({
        queryKey: ['posts', id],
        queryFn: () =>fetchPostById(id),
        enabled: !!id,

    })
}