import axios from "axios"
import type { LoginSchemaType } from "../scheme/login.scheme"

export async function signIn(values: LoginSchemaType) {
  const { data } = await axios.post('https://route-posts.routemisr.com/users/signin', values)
  return data
}
