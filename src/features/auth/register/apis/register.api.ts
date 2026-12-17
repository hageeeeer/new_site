import axios from "axios"
import type { RegisterSchemaType } from "../scheme/register.scheme"

export async function signUp(values:RegisterSchemaType) {

    const { data } = await axios.post(`https://route-posts.routemisr.com/users/signup`, values)
    return data
}
