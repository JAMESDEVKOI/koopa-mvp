import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/modules/core/ui/card"

export const CardMetrics = () => {
  return (
    <>
      <Card className="justify-between">
        <CardHeader>
          <CardTitle>Parámetros por Modelo (Administrador)</CardTitle>
          <CardDescription>
            Define reglas de cotización especificas para cada marca y modelo de
            vehiculo
          </CardDescription>
        </CardHeader>
        <CardContent>
          <button className="cursor-pointer text-sm bg-[#1f4d4a] rounded text-white px-4 py-2">
            Gestionar Parámetros por Modelo
          </button>
        </CardContent>
      </Card>
      <Card className="justify-between">
        <CardHeader>
          <CardTitle>Análisis de Ventas</CardTitle>
          <CardDescription>
            Visualiza el rendimiento de las ventas y el stock de vehículos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <button className="cursor-pointer text-sm bg-[#1f4d4a] rounded text-white px-4 py-2">
            Ver Análisis de Ventas
          </button>
        </CardContent>
      </Card>
    </>
  )
}
