import API from "@/modules/core/lib/axios"
import { ResponseAPI, userSignInResponse } from "@/modules/core/types"
import { SignInAPIReq } from "@/modules/core/types/requests"
import { AxiosError } from "axios"
export const authSignInService = async (user: SignInAPIReq) => {
  try {
    const { data } = await API.post<ResponseAPI<userSignInResponse>>(
      `/auth/signin`,
      user
    )
    return data.data
  } catch (error) {
    const message = (
      (error as AxiosError).response?.data as { message: string }
    )?.message
    throw new Error(message)
  }
}
