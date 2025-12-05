'use client'

import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

const provisoes = [
  {
    competencia: 'Jan/2025',
    ferias: 'R$ 12.400,00',
    decimoTerceiro: 'R$ 12.400,00',
    fgts: 'R$ 2.480,00',
    multaFgts: 'R$ 496,00',
    total: 'R$ 27.776,00',
  },
  {
    competencia: 'Fev/2025',
    ferias: 'R$ 12.900,00',
    decimoTerceiro: 'R$ 12.900,00',
    fgts: 'R$ 2.580,00',
    multaFgts: 'R$ 516,00',
    total: 'R$ 28.896,00',
  },
]

export default function ConsultaProvisoesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Provisões"
        description="Saldos acumulados por competência com evolução visual e exportação."
        actions={<Button>Exportar Excel</Button>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <Select>
            <option>Orbit Tech</option>
            <option>Space Labs</option>
          </Select>
          <Select>
            <option>Todos os funcionários</option>
            <option>Ana Martins</option>
            <option>Bruno Souza</option>
          </Select>
          <Input type="month" aria-label="Competência" defaultValue="2025-02" />
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Saldos acumulados</CardTitle>
          </CardHeader>
          <CardContent className="overflow-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3">Competência</th>
                  <th className="px-4 py-3">Férias</th>
                  <th className="px-4 py-3">13º</th>
                  <th className="px-4 py-3">FGTS</th>
                  <th className="px-4 py-3">Multa FGTS</th>
                  <th className="px-4 py-3">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {provisoes.map((row) => (
                  <tr key={row.competencia} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">{row.competencia}</td>
                    <td className="px-4 py-3 text-slate-700">{row.ferias}</td>
                    <td className="px-4 py-3 text-slate-700">{row.decimoTerceiro}</td>
                    <td className="px-4 py-3 text-slate-700">{row.fgts}</td>
                    <td className="px-4 py-3 text-slate-700">{row.multaFgts}</td>
                    <td className="px-4 py-3 font-semibold text-slate-900">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Evolução do passivo</CardTitle>
            <p className="text-sm text-slate-500">Representação simples com barras proporcionais.</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {provisoes.map((row) => (
              <div key={row.competencia} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>{row.competencia}</span>
                  <span>{row.total}</span>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-100">
                  <div
                    className="h-3 rounded-full bg-primary"
                    style={{ width: row.competencia === 'Fev/2025' ? '88%' : '84%' }}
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
