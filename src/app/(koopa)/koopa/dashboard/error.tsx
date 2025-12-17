"use client";
import PageContainer from "@/modules/core/layout/page-container";
import { removeUserInfoCookiesServerAction } from "@/modules/users/server-actions/remove-userinfo-cookies";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { push } = useRouter();

  const handlerNotAuth = async () => {
    await removeUserInfoCookiesServerAction();
    push("/");
  };

  useEffect(() => {
    if (error.message === "Unauthorized") handlerNotAuth();
  }, [error]);

  return (
    <PageContainer breadcrumbItems={[]}>
      <div>
        <h2>
          Algo salio mal! - Por favor cierra sesion y vuelva a iniciar sesion
        </h2>
        <p>Detalle del error: {error.message}</p>
      </div>
    </PageContainer>
  );
}
