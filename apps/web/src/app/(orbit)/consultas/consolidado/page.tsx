'use client'

import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

const categorias = [
  {
    grupo: 'Remuneração',
    detalhes: ['Salários', 'HE Folha', 'HE Fora', 'Comissões'],
    custoFolha: 'R$ 940.000,00',
    custoFora: 'R$ 68.500,00',
    total: 'R$ 1.008.500,00',
  },
  {
    grupo: 'Encargos',
    detalhes: ['INSS', 'RAT', 'FAP', 'Terceiros', 'FGTS'],
    custoFolha: 'R$ 280.000,00',
    custoFora: 'R$ 0,00',
    total: 'R$ 280.000,00',
  },
  {
    grupo: 'Provisões',
    detalhes: ['Férias', '1/3', '13º', 'FGTS s/ provisões', 'Multa'],
    custoFolha: 'R$ 86.300,00',
    custoFora: 'R$ 0,00',
    total: 'R$ 86.300,00',
  },
  {
    grupo: 'Benefícios',
    detalhes: ['Saúde', 'Odonto', 'VT', 'VA/VR', 'Outros'],
    custoFolha: 'R$ 52.000,00',
    custoFora: 'R$ 14.900,00',
    total: 'R$ 66.900,00',
  },
]

export default function ConsultaConsolidadoPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Custo Consolidado"
        description="Visão agrupada por categoria com totais por competência e exportação."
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
          <Input type="month" aria-label="Início" defaultValue="2025-01" />
          <Input type="month" aria-label="Fim" defaultValue="2025-02" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resumo consolidado</CardTitle>
        </CardHeader>
        <CardContent className="overflow-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Custo Folha</th>
                <th className="px-4 py-3">Custo Fora</th>
                <th className="px-4 py-3">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {categorias.map((item) => (
                <tr key={item.grupo} className="align-top hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-800">{item.grupo}</p>
                    <p className="text-xs text-slate-500">{item.detalhes.join(', ')}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{item.custoFolha}</td>
                  <td className="px-4 py-3 text-slate-700">{item.custoFora}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{item.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
        <CardFooter className="flex items-center justify-between border-t bg-slate-50 text-sm">
          <p className="font-semibold text-slate-800">Total geral</p>
          <p className="text-primary font-semibold">R$ 1.441.700,00</p>
        </CardFooter>
      </Card>
    </div>
  )
}
