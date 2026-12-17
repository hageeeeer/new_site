import axios from "axios";
import type { ProfileRes } from "../interface/profile.interface";


export async function getProfile(userId:string):Promise<ProfileRes> {
    const token = localStorage.getItem('userToken')
    const {data}= await axios.get(`https://route-posts.routemisr.com/users/${userId}/profile`,{
        headers:{
            'Authorization':`Bearer ${token}`
        }
    })

    return data
}