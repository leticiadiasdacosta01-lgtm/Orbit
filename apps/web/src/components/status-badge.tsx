interface StatusBadgeProps {
  status: string
}

const statusStyles: Record<string, string> = {
  Ativo: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Inativo: 'bg-slate-100 text-slate-700 ring-slate-200',
  Aberta: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Fechada: 'bg-rose-50 text-rose-700 ring-rose-200',
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const styles = statusStyles[status] || 'bg-blue-50 text-blue-700 ring-blue-200'

  return (
    <span className={`rounded-full px-2 py-1 text-xs font-semibold ring-1 ring-inset ${styles}`}>
      {status}
    </span>
  )
}
