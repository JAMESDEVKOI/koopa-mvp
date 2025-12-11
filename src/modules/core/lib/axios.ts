import axios from "axios"
import { Env } from "./env"
import { getInfoCookiesServerAction } from "@/modules/users/server-actions/get-userinfo-cookie"
import { NotAuthorizedError } from "../error"

const API = axios.create({ baseURL: Env.API_URL })

API.interceptors.request.use(async (config) => {
  const { token } = await getInfoCookiesServerAction()
  if (!token) return config

  config.headers.authorization = `Bearer ${token}`
  return config
})

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response.status === 401) {
      throw new NotAuthorizedError("Unauthorized")
    }

    return Promise.reject(error)
  }
)

export default API
