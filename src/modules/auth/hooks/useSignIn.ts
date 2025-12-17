import { userSignInResponse } from "@/modules/core/types";
import { SignInAPIReq } from "@/modules/core/types/requests";
import { saveUserInfoCookiesServerAction } from "@/modules/users/server-actions";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { authSignInService } from "../services";
import { signInZodSchema } from "../validators/signin.schema";
export const useSignIn = () => {
  const router = useRouter();
  const form = useForm<SignInAPIReq>({
    resolver: zodResolver(signInZodSchema),
    defaultValues: {},
  });
  const { isPending, mutate } = useMutation<any, AxiosError, SignInAPIReq>({
    mutationFn: authSignInService,
    mutationKey: ["user/signin"],
  });

  const onSubmit = (data: SignInAPIReq) => {
    mutate(data, {
      onSuccess: async (response: userSignInResponse) => {
        try {
          const { token, user } = response;
          await saveUserInfoCookiesServerAction({
            user,
            token,
          });
          toast.success("Bienvenido a KOOPA PLATFORM");

          // Usar window.location para forzar navegación completa y ejecutar middleware
          window.location.href = "/koopa/dashboard";
        } catch (error) {
          console.error("Error en login:", error);
          toast.error("Error al iniciar sesión");
        }
      },
      onError: (error: AxiosError) => {
        const message =
          (error.response?.data as any)?.message || "Error al iniciar sesión";
        toast.error(message);
      },
    });
  };
  return {
    form,
    onSubmit,
    isPending,
  };
};
