import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {fetchPosts, fetchPostById, createPost, updatePost, deletePost} from "../service/post.service";
import {Post} from "../App";
// ✅ queryKey = clé de cache unique
export const usePost = (limit: number = 5) =>{
    return useQuery({
        queryKey: ['posts', limit],
        queryFn:()=>fetchPosts(limit),
    })
}
//POST
export const useCreatePost=()=>{
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: createPost,
        onSuccess: (newPost)=>{
            console.log('Post créer ', newPost)
            //Invalider le cache - force un refetch de la liste
            queryClient.invalidateQueries({ queryKey: ['posts']})
        },
        onError: (error: Error) => {
            console.error('Creation erreur', error.message)
        }
    })
}
//PUT
export const useUpdatePost = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: updatePost,
        onSuccess: (newPost)=>{
            console.log('Post updated successfully', newPost)
            // queryClient.invalidateQueries({ queryKey: ['posts']})
            queryClient.setQueryData(['posts'],(oldPosts: Post[])=>[
                newPost, oldPosts
            ])
        },
        onError: (error: Error) => {
            console.error('Modification erreur', error.message)
        }
    })
}
export const usePostById     = (id: number) => {
    return useQuery({
        queryKey: ['posts', id],
        queryFn: () =>fetchPostById(id),
        enabled: !!id,

    })
}
//DELETE
export const useDeletePost = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: deletePost,

        onSuccess: (_, id)=>{
            console.log('Post deleted successfully', id)
            queryClient.invalidateQueries({ queryKey: ['posts']})
        },
        onError: (error: Error) => {
            console.error('Deleting error', error.message)
        }
    })
}