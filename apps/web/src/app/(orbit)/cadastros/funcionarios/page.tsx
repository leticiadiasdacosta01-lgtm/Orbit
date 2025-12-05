'use client'

import { PageHeader } from '@/components/page-header'
import { StatusBadge } from '@/components/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

const funcionarios = [
  {
    nome: 'Ana Martins',
    cpf: '123.456.789-00',
    cargo: 'Gerente de Produto',
    departamento: 'Tecnologia',
    salario: 'R$ 18.500,00',
    status: 'Ativo',
  },
  {
    nome: 'Bruno Souza',
    cpf: '987.654.321-00',
    cargo: 'Analista Financeiro',
    departamento: 'Financeiro',
    salario: 'R$ 8.200,00',
    status: 'Ativo',
  },
  {
    nome: 'Carla Nunes',
    cpf: '111.222.333-44',
    cargo: 'Coordenadora de Operações',
    departamento: 'Operações',
    salario: 'R$ 12.000,00',
    status: 'Inativo',
  },
]

export default function FuncionariosPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Funcionários"
        description="Mantenha o cadastro completo de colaboradores, remuneração, benefícios e histórico."
        actions={<Button>Novo Funcionário</Button>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <p className="text-sm text-slate-500">Selecione empresa e status para refinar a lista.</p>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-4">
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
          <Input placeholder="Buscar por nome" className="md:col-span-2" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Funcionários</CardTitle>
          <p className="text-sm text-slate-500">Tabela com informações essenciais e status atual.</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto rounded-lg border">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3">Nome</th>
                  <th className="px-4 py-3">CPF</th>
                  <th className="px-4 py-3">Cargo</th>
                  <th className="px-4 py-3">Departamento</th>
                  <th className="px-4 py-3">Salário Atual</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {funcionarios.map((func) => (
                  <tr key={func.cpf} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">{func.nome}</td>
                    <td className="px-4 py-3 text-slate-600">{func.cpf}</td>
                    <td className="px-4 py-3 text-slate-600">{func.cargo}</td>
                    <td className="px-4 py-3 text-slate-600">{func.departamento}</td>
                    <td className="px-4 py-3 text-slate-800">{func.salario}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={func.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm">
                          Editar
                        </Button>
                        <Button variant="outline" size="sm">Abrir cadastro</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Cadastros completos incluem abas de Dados Básicos, Remuneração e Benefícios conforme a especificação.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
