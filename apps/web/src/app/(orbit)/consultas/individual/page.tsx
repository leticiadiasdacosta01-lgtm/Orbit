'use client'

import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

const custos = [
  {
    competencia: 'Jan/2025',
    remuneracao: 'R$ 18.500,00',
    encargos: 'R$ 6.110,00',
    beneficios: 'R$ 1.200,00',
    provisoes: 'R$ 2.150,00',
    total: 'R$ 27.960,00',
  },
  {
    competencia: 'Fev/2025',
    remuneracao: 'R$ 18.900,00',
    encargos: 'R$ 6.230,00',
    beneficios: 'R$ 1.180,00',
    provisoes: 'R$ 2.190,00',
    total: 'R$ 28.500,00',
  },
]

export default function ConsultaIndividualPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Custo Individual"
        description="Filtro por empresa, colaborador e período com totalizadores e exportação."
        actions={<Button>Exportar Excel</Button>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-4">
          <Select>
            <option>Orbit Tech</option>
            <option>Space Labs</option>
          </Select>
          <Select>
            <option>Ana Martins</option>
            <option>Bruno Souza</option>
          </Select>
          <Input type="month" aria-label="Início" defaultValue="2025-01" />
          <Input type="month" aria-label="Fim" defaultValue="2025-02" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resultado</CardTitle>
        </CardHeader>
        <CardContent className="overflow-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3">Competência</th>
                <th className="px-4 py-3">Remuneração</th>
                <th className="px-4 py-3">Encargos</th>
                <th className="px-4 py-3">Benefícios</th>
                <th className="px-4 py-3">Provisões</th>
                <th className="px-4 py-3">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {custos.map((item) => (
                <tr key={item.competencia} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-800">{item.competencia}</td>
                  <td className="px-4 py-3 text-slate-700">{item.remuneracao}</td>
                  <td className="px-4 py-3 text-slate-700">{item.encargos}</td>
                  <td className="px-4 py-3 text-slate-700">{item.beneficios}</td>
                  <td className="px-4 py-3 text-slate-700">{item.provisoes}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{item.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
        <CardFooter className="flex items-center justify-between border-t bg-slate-50 text-sm">
          <p className="font-semibold text-slate-800">Total do período</p>
          <p className="text-primary font-semibold">R$ 56.460,00</p>
        </CardFooter>
      </Card>
    </div>
  )
}
