import { ChangePasswordDialog } from "@/modules/auth/components/ChangePasswordDialog";
import PageContainer from "@/modules/core/layout/page-container";
import { Avatar, AvatarFallback, AvatarImage } from "@/modules/core/ui/avatar";
import { Badge } from "@/modules/core/ui/badge";
import { Button } from "@/modules/core/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/modules/core/ui/card";
import { Heading } from "@/modules/core/ui/heading";
import { Separator } from "@/modules/core/ui/separator";
import { getInfoCookiesServerAction } from "@/modules/users/server-actions/get-userinfo-cookie";
import { redirect } from "next/navigation";
import { ProfileForm } from "./ProfileForm";

const breadcrumbItems = [
  { title: "Dashboard", link: "/koopa/dashboard" },
  { title: "Perfil", link: "/koopa/dashboard/profile" },
];

export default async function ProfilePage() {
  const { user } = await getInfoCookiesServerAction();
  console.log(user);
  if (!user) {
    redirect("/");
  }

  const formatDate = (date: Date | undefined) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
    });
  };
  return (
    <PageContainer scrollable={true} breadcrumbItems={breadcrumbItems}>
      <div className="space-y-6">
        <Heading
          title="Mi Perfil"
          description="Administra tu información personal y configuración de cuenta"
        />
        <Separator />

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle>Información General</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center space-y-4">
                <Avatar className="h-32 w-32">
                  <AvatarImage
                    src={user.avatar || undefined}
                    alt={user.name || "Usuario"}
                  />
                  <AvatarFallback className="text-3xl">
                    {user.name
                      ? user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()
                          .slice(0, 2)
                      : "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center">
                  <h3 className="text-xl font-semibold">
                    {user.name || "Usuario"}
                  </h3>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                  <Badge className="mt-2">
                    {user.role === "ADMIN" ? "Administrador" : "Ventas"}
                  </Badge>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                {user.phone && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Teléfono
                    </p>
                    <p className="text-sm">{user.phone}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Detalles de la Cuenta</CardTitle>
              <CardDescription>
                Actualiza tu información personal
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProfileForm
                initialData={{
                  name: user.name,
                  email: user.email,
                  phone: user.phone,
                  avatar: user.avatar,
                }}
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Seguridad</CardTitle>
            <CardDescription>
              Administra la seguridad de tu cuenta
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Contraseña</p>
                <p className="text-sm text-muted-foreground">
                  Mantén tu cuenta segura
                </p>
              </div>
              <ChangePasswordDialog />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Autenticación de Dos Factores</p>
                <p className="text-sm text-muted-foreground">
                  Agrega una capa extra de seguridad
                </p>
              </div>
              <Button variant="outline">Configurar</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
