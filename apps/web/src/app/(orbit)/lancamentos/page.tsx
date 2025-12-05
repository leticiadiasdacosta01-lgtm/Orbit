'use client'

import { PageHeader } from '@/components/page-header'
import { StatusBadge } from '@/components/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

const lancamentos = [
  {
    funcionario: 'Ana Martins',
    salarioBase: 'R$ 18.500,00',
    heFolha: '12',
    heFora: '6',
    comissao: 'R$ 2.300,00',
    comissaoEncargos: true,
    copartSaude: 'R$ 200,00',
    copartOdonto: 'R$ 35,00',
    bonificacao: 'R$ 0,00',
    descontos: 'R$ 120,00',
  },
  {
    funcionario: 'Bruno Souza',
    salarioBase: 'R$ 8.200,00',
    heFolha: '4',
    heFora: '2',
    comissao: 'R$ 600,00',
    comissaoEncargos: false,
    copartSaude: 'R$ 180,00',
    copartOdonto: 'R$ 35,00',
    bonificacao: 'R$ 250,00',
    descontos: 'R$ 0,00',
  },
]

export default function LancamentosPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Lançamentos"
        description="Atualize horas extras, comissões e coparticipações por competência."
        actions={<Button>Salvar alterações</Button>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Selecione a competência</CardTitle>
          <p className="text-sm text-slate-500">Dados mockados para edição inline.</p>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <Select>
            <option>Orbit Tech</option>
            <option>Space Labs</option>
          </Select>
          <Input type="month" aria-label="Competência" defaultValue="2025-02" />
          <div className="flex items-center gap-2 text-sm">
            <StatusBadge status="Aberta" />
            <span className="text-slate-600">Competência aberta</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex items-center justify-between">
          <div>
            <CardTitle>Lançamentos por funcionário</CardTitle>
            <p className="text-sm text-slate-500">Clique nos campos para editar valores demonstrativos.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Salvar Alterações</Button>
            <Button variant="outline">Fechar Competência</Button>
          </div>
        </CardHeader>
        <CardContent className="overflow-auto">
          <table className="min-w-[960px] divide-y divide-slate-200 text-xs md:text-sm">
            <thead className="bg-slate-50 text-left uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-3 py-2">Funcionário</th>
                <th className="px-3 py-2">Salário Base</th>
                <th className="px-3 py-2">Qtd HE Folha</th>
                <th className="px-3 py-2">Qtd HE Fora</th>
                <th className="px-3 py-2">Comissão R$</th>
                <th className="px-3 py-2">Comissão c/ Encargos?</th>
                <th className="px-3 py-2">Copart. Saúde</th>
                <th className="px-3 py-2">Copart. Odonto</th>
                <th className="px-3 py-2">Bonificação</th>
                <th className="px-3 py-2">Descontos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {lancamentos.map((row) => (
                <tr key={row.funcionario} className="hover:bg-slate-50">
                  <td className="px-3 py-2 font-semibold text-slate-800">{row.funcionario}</td>
                  <td className="px-3 py-2 text-slate-600">{row.salarioBase}</td>
                  <td className="px-3 py-2">
                    <Input defaultValue={row.heFolha} />
                  </td>
                  <td className="px-3 py-2">
                    <Input defaultValue={row.heFora} />
                  </td>
                  <td className="px-3 py-2">
                    <Input defaultValue={row.comissao} />
                  </td>
                  <td className="px-3 py-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <input type="checkbox" defaultChecked={row.comissaoEncargos} className="rounded border-slate-300" />
                      Sim
                    </label>
                  </td>
                  <td className="px-3 py-2">
                    <Input defaultValue={row.copartSaude} />
                  </td>
                  <td className="px-3 py-2">
                    <Input defaultValue={row.copartOdonto} />
                  </td>
                  <td className="px-3 py-2">
                    <Input defaultValue={row.bonificacao} />
                  </td>
                  <td className="px-3 py-2">
                    <Input defaultValue={row.descontos} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
