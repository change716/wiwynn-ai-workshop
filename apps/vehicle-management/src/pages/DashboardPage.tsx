import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart'
import { PieChart, Pie, Cell } from 'recharts'
import { Car, CheckCircle, Wrench, Users } from 'lucide-react'
import type { Vehicle } from '@/mocks/data/vehicles'
import type { Employee } from '@/mocks/data/employees'

const CHART_COLORS = {
  available: 'hsl(142, 71%, 45%)',
  maintenance: 'hsl(38, 92%, 50%)',
  retired: 'hsl(0, 72%, 51%)',
}

const chartConfig = {
  available: { label: '可用', color: CHART_COLORS.available },
  maintenance: { label: '維修中', color: CHART_COLORS.maintenance },
  retired: { label: '已報廢', color: CHART_COLORS.retired },
}

const statCards = [
  {
    label: '總車輛數',
    key: 'total' as const,
    icon: Car,
    gradient: 'from-blue-500/10 to-blue-600/5',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-600',
    border: 'border-blue-500/20',
  },
  {
    label: '可用車輛',
    key: 'available' as const,
    icon: CheckCircle,
    gradient: 'from-emerald-500/10 to-emerald-600/5',
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-600',
    border: 'border-emerald-500/20',
  },
  {
    label: '維修中',
    key: 'maintenance' as const,
    icon: Wrench,
    gradient: 'from-orange-500/10 to-orange-600/5',
    iconBg: 'bg-orange-500/10',
    iconColor: 'text-orange-600',
    border: 'border-orange-500/20',
  },
  {
    label: '員工總數',
    key: 'employees' as const,
    icon: Users,
    gradient: 'from-violet-500/10 to-violet-600/5',
    iconBg: 'bg-violet-500/10',
    iconColor: 'text-violet-600',
    border: 'border-violet-500/20',
  },
]

export function DashboardPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])

  useEffect(() => {
    fetch('/api/vehicles').then(r => r.json()).then(setVehicles)
    fetch('/api/employees').then(r => r.json()).then(setEmployees)
  }, [])

  const available = vehicles.filter(v => v.status === 'available').length
  const maintenance = vehicles.filter(v => v.status === 'maintenance').length
  const retired = vehicles.filter(v => v.status === 'retired').length

  const values: Record<string, number> = {
    total: vehicles.length,
    available,
    maintenance,
    employees: employees.length,
  }

  const chartData = [
    { name: 'available', value: available },
    { name: 'maintenance', value: maintenance },
    { name: 'retired', value: retired },
  ].filter(d => d.value > 0)

  const total = available + maintenance + retired

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">儀表板</h2>
        <p className="text-muted-foreground text-sm mt-1">車隊即時運營概覽</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map(({ label, key, icon: Icon, gradient, iconBg, iconColor, border }) => (
          <Card
            key={key}
            className={`bg-gradient-to-br ${gradient} ${border} border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5`}
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2 pt-4 px-4">
              <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {label}
              </CardTitle>
              <div className={`${iconBg} rounded-lg p-1.5`}>
                <Icon className={`h-4 w-4 ${iconColor}`} />
              </div>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <p className="text-3xl font-bold tabular-nums">{values[key]}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">車輛狀態分佈</CardTitle>
            <CardDescription>目前 {total} 輛車的狀態佔比</CardDescription>
          </CardHeader>
          <CardContent>
            {total === 0 ? (
              <div className="h-64 flex items-center justify-center text-muted-foreground text-sm">
                目前沒有車輛資料
              </div>
            ) : (
              <ChartContainer config={chartConfig} className="mx-auto h-64 w-full">
                <PieChart>
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        nameKey="name"
                        formatter={(value, name) => [
                          `${value} 輛 (${Math.round((Number(value) / total) * 100)}%)`,
                          chartConfig[name as keyof typeof chartConfig]?.label ?? name,
                        ]}
                      />
                    }
                  />
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={68}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    nameKey="name"
                  >
                    {chartData.map(entry => (
                      <Cell
                        key={entry.name}
                        fill={CHART_COLORS[entry.name as keyof typeof CHART_COLORS]}
                        stroke="transparent"
                      />
                    ))}
                  </Pie>
                  <ChartLegend
                    content={
                      <ChartLegendContent
                        nameKey="name"
                        formatter={name =>
                          chartConfig[name as keyof typeof chartConfig]?.label ?? name
                        }
                      />
                    }
                  />
                </PieChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        {/* Status breakdown list */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">狀態明細</CardTitle>
            <CardDescription>各狀態車輛數量</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-2">
            {[
              { label: '可用', value: available, color: 'bg-emerald-500', pct: total ? Math.round((available / total) * 100) : 0 },
              { label: '維修中', value: maintenance, color: 'bg-orange-500', pct: total ? Math.round((maintenance / total) * 100) : 0 },
              { label: '已報廢', value: retired, color: 'bg-red-500', pct: total ? Math.round((retired / total) * 100) : 0 },
            ].map(({ label, value, color, pct }) => (
              <div key={label} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
                    <span className="font-medium">{label}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold">{value}</span>
                    <span className="text-muted-foreground ml-1.5 text-xs">({pct}%)</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${color} transition-all duration-500`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
