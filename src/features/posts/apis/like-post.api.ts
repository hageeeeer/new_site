import axios from "axios"




export async function postLike(id: string): Promise<any> {

    const token = localStorage.getItem('userToken')
    if (!token)
        throw new Error('login forst')

    const { data } = await axios.put(`https://route-posts.routemisr.com/posts/${id}/like`, null, {
        headers: {
            AUTHORIZATION: `Bearer ${token}`
        }
    })

    return data
}