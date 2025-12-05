'use client'

import { PageHeader } from '@/components/page-header'
import { StatusBadge } from '@/components/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

const cargos = [
  { nome: 'Engenheiro de Software Sênior', empresa: 'Orbit Tech', status: 'Ativo' },
  { nome: 'Analista Financeiro', empresa: 'Orbit Tech', status: 'Ativo' },
  { nome: 'Coordenador de Operações', empresa: 'Space Labs', status: 'Inativo' },
  { nome: 'Especialista de Pessoas', empresa: 'Space Labs', status: 'Ativo' },
]

export default function CargosPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Cargos"
        description="Gerencie os cargos disponíveis por empresa e acompanhe seu status."
        actions={<Button>Novo Cargo</Button>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <p className="text-sm text-slate-500">Filtre por empresa e status para visualizar cargos específicos.</p>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <Select>
            <option value="">Todas as empresas</option>
            <option>Orbit Tech</option>
            <option>Space Labs</option>
          </Select>
          <Select>
            <option value="">Todos os status</option>
            <option>Ativo</option>
            <option>Inativo</option>
          </Select>
          <Input placeholder="Buscar por nome" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cargos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-lg border">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3">Nome</th>
                  <th className="px-4 py-3">Empresa</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {cargos.map((cargo) => (
                  <tr key={cargo.nome} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">{cargo.nome}</td>
                    <td className="px-4 py-3 text-slate-600">{cargo.empresa}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={cargo.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm">
                          Editar
                        </Button>
                        <Button variant="outline" size="sm">
                          {cargo.status === 'Ativo' ? 'Inativar' : 'Ativar'}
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
