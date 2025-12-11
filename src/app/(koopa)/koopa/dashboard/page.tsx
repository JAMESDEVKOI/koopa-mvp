import { CalendarDateRangePicker } from "@/modules/core/components/date-range-picker"
import PageContainer from "@/modules/core/layout/page-container"

import { Button } from "@/modules/core/ui/button"

import { CardStats } from "@/modules/dashboard/components"
import { CardMetrics } from "@/modules/dashboard/components/CardMetrics"

export default async function DashboardPage() {
  return (
    <PageContainer scrollable={true}>
      <div className="space-y-2">
        <div className="flex items-center  justify-center space-y-2">
          <h2 className=" text-2xl font-bold tracking-tight">
            Dashboard General
          </h2>
          <div className="hidden items-center space-x-2">
            <CalendarDateRangePicker />
            <Button>Download</Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <CardStats />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <CardMetrics />
          </div>
        </div>
      </div>
    </PageContainer>
  )
}
