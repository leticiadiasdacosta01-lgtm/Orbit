'use client'

import { PageHeader } from '@/components/page-header'
import { StatusBadge } from '@/components/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const empresas = [
  {
    nomeFantasia: 'Orbit Tech',
    cnpj: '12.345.678/0001-90',
    regime: 'Lucro Real',
    status: 'Ativo',
  },
  {
    nomeFantasia: 'Space Labs',
    cnpj: '98.765.432/0001-12',
    regime: 'Lucro Presumido',
    status: 'Ativo',
  },
  {
    nomeFantasia: 'Cosmos Serviços',
    cnpj: '11.222.333/0001-55',
    regime: 'Simples Nacional',
    status: 'Inativo',
  },
]

export default function EmpresasPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Empresas"
        description="Cadastre novas empresas, edite dados e controle o status de cada unidade jurídica."
        actions={<Button>Nova Empresa</Button>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Empresas cadastradas</CardTitle>
          <p className="text-sm text-slate-500">Dados mockados para demonstração inicial.</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-lg border">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3">Nome Fantasia</th>
                  <th className="px-4 py-3">CNPJ</th>
                  <th className="px-4 py-3">Regime Tributário</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {empresas.map((empresa) => (
                  <tr key={empresa.nomeFantasia} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">{empresa.nomeFantasia}</td>
                    <td className="px-4 py-3 text-slate-600">{empresa.cnpj}</td>
                    <td className="px-4 py-3 text-slate-600">{empresa.regime}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={empresa.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm">
                          Editar
                        </Button>
                        <Button variant="outline" size="sm">
                          {empresa.status === 'Ativo' ? 'Inativar' : 'Ativar'}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
