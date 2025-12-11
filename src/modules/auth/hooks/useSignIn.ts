import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { signInZodSchema } from "../validators/signin.schema"
import { SignInAPIReq } from "@/modules/core/types/requests"
import { useMutation } from "@tanstack/react-query"
import { authSignInService } from "../services"
import { AxiosError } from "axios"
import { userSignInResponse } from "@/modules/core/types"
import { saveUserInfoCookiesServerAction } from "@/modules/users/server-actions"
import toast from "react-hot-toast"
export const useSignIn = () => {
  const router = useRouter()
  const form = useForm<SignInAPIReq>({
    resolver: zodResolver(signInZodSchema),
    defaultValues: {},
  })
  const { isPending, mutate } = useMutation<any, AxiosError, SignInAPIReq>({
    mutationFn: authSignInService,
    mutationKey: ["user/signin"],
  })

  const onSubmit = (data: SignInAPIReq) => {
    mutate(data, {
      onSuccess: async (response: userSignInResponse) => {
        const { token, user } = response
        await saveUserInfoCookiesServerAction({
          user,
          token,
        })
        toast.success("Bienvenido a KOOPA PLATFORM")
        router.push("/koopa/dashboard")
      },
    })
  }
  return {
    form,
    onSubmit,
    isPending,
  }
}
