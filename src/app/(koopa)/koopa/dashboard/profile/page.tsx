"use client"

import PageContainer from "@/modules/core/layout/page-container"
import { Heading } from "@/modules/core/ui/heading"
import { Separator } from "@/modules/core/ui/separator"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/modules/core/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/modules/core/ui/avatar"
import { Badge } from "@/modules/core/ui/badge"
import { Button } from "@/modules/core/ui/button"
import { Input } from "@/modules/core/ui/input"
import { Label } from "@/modules/core/ui/label"
import { Icons } from "@/modules/core/components/icons"

const breadcrumbItems = [
  { title: "Dashboard", link: "/koopa/dashboard" },
  { title: "Perfil", link: "/koopa/dashboard/profile" },
]

const mockUserData = {
  id: "user-001",
  name: "Juan Pérez",
  email: "juan.perez@koopa.com",
  role: "ADMIN",
  phone: "+1 234 567 8900",
  department: "Ventas",
  location: "Ciudad de México, México",
  joinDate: "Enero 2023",
  avatar: "",
  stats: {
    quotesCreated: 156,
    salesClosed: 89,
    totalRevenue: "$2,450,000",
    avgResponseTime: "2.5 horas"
  }
}

export default function ProfilePage() {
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
                  <AvatarImage src={mockUserData.avatar} alt={mockUserData.name} />
                  <AvatarFallback className="text-3xl">
                    {mockUserData.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center">
                  <h3 className="text-xl font-semibold">{mockUserData.name}</h3>
                  <p className="text-sm text-muted-foreground">{mockUserData.email}</p>
                  <Badge className="mt-2">{mockUserData.role}</Badge>
                </div>
                <Button variant="outline" className="w-full">
                  <Icons.user className="mr-2 h-4 w-4" />
                  Cambiar Foto
                </Button>
              </div>

              <Separator />

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Departamento</p>
                  <p className="text-sm">{mockUserData.department}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Ubicación</p>
                  <p className="text-sm">{mockUserData.location}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Fecha de ingreso</p>
                  <p className="text-sm">{mockUserData.joinDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Detalles de la Cuenta</CardTitle>
              <CardDescription>Actualiza tu información personal</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Nombre</Label>
                    <Input id="firstName" defaultValue={mockUserData.name.split(" ")[0]} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Apellido</Label>
                    <Input id="lastName" defaultValue={mockUserData.name.split(" ")[1]} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <Input id="email" type="email" defaultValue={mockUserData.email} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" defaultValue={mockUserData.phone} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Departamento</Label>
                  <Input id="department" defaultValue={mockUserData.department} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Ubicación</Label>
                  <Input id="location" defaultValue={mockUserData.location} />
                </div>

                <Separator />

                <div className="flex justify-end space-x-2">
                  <Button variant="outline">Cancelar</Button>
                  <Button>Guardar Cambios</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Estadísticas de Rendimiento</CardTitle>
            <CardDescription>Tu desempeño en los últimos 30 días</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Icons.clipboardList className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm font-medium text-muted-foreground">Cotizaciones Creadas</p>
                </div>
                <p className="text-2xl font-bold">{mockUserData.stats.quotesCreated}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Icons.trendingUp className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm font-medium text-muted-foreground">Ventas Cerradas</p>
                </div>
                <p className="text-2xl font-bold">{mockUserData.stats.salesClosed}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Icons.dollar className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm font-medium text-muted-foreground">Ingresos Totales</p>
                </div>
                <p className="text-2xl font-bold">{mockUserData.stats.totalRevenue}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Icons.barChart className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm font-medium text-muted-foreground">Tiempo de Respuesta</p>
                </div>
                <p className="text-2xl font-bold">{mockUserData.stats.avgResponseTime}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Seguridad</CardTitle>
            <CardDescription>Administra la seguridad de tu cuenta</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Contraseña</p>
                <p className="text-sm text-muted-foreground">Última actualización hace 3 meses</p>
              </div>
              <Button variant="outline">Cambiar Contraseña</Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Autenticación de Dos Factores</p>
                <p className="text-sm text-muted-foreground">Agrega una capa extra de seguridad</p>
              </div>
              <Button variant="outline">Configurar</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  )
}
