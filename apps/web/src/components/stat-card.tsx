import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ReactNode } from 'react'

interface StatCardProps {
  title: string
  value: string
  helper?: string
  icon?: ReactNode
  tone?: 'success' | 'danger' | 'info'
}

const toneClasses: Record<NonNullable<StatCardProps['tone']>, string> = {
  success: 'bg-emerald-50 text-emerald-700',
  danger: 'bg-rose-50 text-rose-700',
  info: 'bg-blue-50 text-blue-700',
}

export function StatCard({ title, value, helper, icon, tone }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-slate-600">{title}</CardTitle>
        {icon ? <div className="text-primary">{icon}</div> : null}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-slate-900">{value}</div>
        {helper ? (
          <p
            className={`mt-2 inline-flex rounded-full px-2 py-1 text-xs font-medium ${tone ? toneClasses[tone] : 'text-slate-500'}`}
          >
            {helper}
          </p>
        ) : null}
      </CardContent>
    </Card>
  )
}
