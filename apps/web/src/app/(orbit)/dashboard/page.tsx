'use client'

import { PageHeader } from '@/components/page-header'
import { StatCard } from '@/components/stat-card'
import { StatusBadge } from '@/components/status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingDown, TrendingUp, Users, Wallet } from 'lucide-react'

const summaryCards = [
  {
    title: 'Total de Funcionários',
    value: '126',
    helper: '+8 desde o último mês',
    tone: 'info' as const,
    icon: <Users className="h-5 w-5" />,
  },
  {
    title: 'Custo Total do Mês',
    value: 'R$ 1.284.300,00',
    helper: 'Competência 02/2025 em aberto',
    tone: 'success' as const,
    icon: <Wallet className="h-5 w-5" />,
  },
  {
    title: 'Custo Médio por Funcionário',
    value: 'R$ 10.191,27',
    helper: 'Inclui provisões e encargos',
    tone: 'info' as const,
    icon: <TrendingUp className="h-5 w-5" />,
  },
]

const monthlyCost = [
  { label: 'Set', value: 910_000 },
  { label: 'Out', value: 978_000 },
  { label: 'Nov', value: 1_040_000 },
  { label: 'Dez', value: 1_120_000 },
  { label: 'Jan', value: 1_210_000 },
  { label: 'Fev', value: 1_284_300 },
]

const distribution = [
  { label: 'Salários', value: 54, color: '#1e40af' },
  { label: 'Encargos', value: 18, color: '#0ea5e9' },
  { label: 'Benefícios', value: 20, color: '#10b981' },
  { label: 'Provisões', value: 8, color: '#f59e0b' },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Visão geral"
        description="Acompanhe os custos consolidados, a evolução mensal e a distribuição por categoria."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {summaryCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex items-center justify-between">
            <div>
              <CardTitle>Evolução do custo total (últimos 6 meses)</CardTitle>
              <p className="text-sm text-slate-500">Valores em milhares de reais</p>
            </div>
            <StatusBadge status="Aberta" />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-6 gap-3">
              {monthlyCost.map((month) => (
                <div key={month.label} className="flex flex-col justify-end gap-2 text-center">
                  <div
                    className="mx-auto w-full max-w-[72px] rounded-md bg-gradient-to-t from-primary/10 via-primary/40 to-primary"
                    style={{ height: `${(month.value / 1_300_000) * 240}px` }}
                    aria-label={`Custo de ${month.label}`}
                  />
                  <div className="text-xs font-semibold text-slate-600">{month.label}</div>
                  <div className="text-[11px] text-slate-500">{(month.value / 1000).toFixed(0)}k</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribuição por categoria</CardTitle>
            <p className="text-sm text-slate-500">Salários, encargos, benefícios e provisões</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="mx-auto aspect-square w-48 rounded-full"
              style={{
                background: `conic-gradient(${distribution
                  .map((item, index) => {
                    const start = distribution.slice(0, index).reduce((acc, curr) => acc + curr.value, 0)
                    const end = start + item.value
                    return `${item.color} ${start}% ${end}%`
                  })
                  .join(', ')})`,
              }}
            />
            <div className="space-y-2">
              {distribution.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <p className="text-sm font-medium text-slate-700">{item.label}</p>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{item.value}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle>Alertas rápidos</CardTitle>
            <p className="text-sm text-slate-500">Acompanhe variações relevantes e pendências</p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <StatusBadge status="Aberta" />
            <span className="rounded-full bg-amber-50 px-2 py-1 font-semibold text-amber-700 ring-1 ring-amber-200">
              4 pendências
            </span>
          </div>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg bg-amber-50 p-4 text-amber-800 ring-1 ring-amber-200">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <TrendingUp className="h-4 w-4" />
              Hora extra fora da folha ↑ 12%
            </div>
            <p className="mt-2 text-xs text-amber-700">Revisar limites de HE para equipe comercial.</p>
          </div>
          <div className="rounded-lg bg-emerald-50 p-4 text-emerald-800 ring-1 ring-emerald-200">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <TrendingDown className="h-4 w-4" />
              Benefícios ↓ 6%
            </div>
            <p className="mt-2 text-xs text-emerald-700">Redução após renegociação de plano de saúde.</p>
          </div>
          <div className="rounded-lg bg-blue-50 p-4 text-blue-800 ring-1 ring-blue-200">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Wallet className="h-4 w-4" />
              Comissão com encargos
            </div>
            <p className="mt-2 text-xs text-blue-700">Competência atual inclui 18 colaboradores com comissão tributável.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
