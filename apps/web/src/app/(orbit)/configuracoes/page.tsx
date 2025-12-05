'use client'

import { PageHeader } from '@/components/page-header'
import { StatusBadge } from '@/components/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

const usuarios = [
  {
    nome: 'Marina Silva',
    email: 'marina.silva@orbit.com',
    perfil: 'Admin',
    empresas: 'Orbit Tech, Space Labs',
    status: 'Ativo',
  },
  {
    nome: 'Rafael Costa',
    email: 'rafael.costa@orbit.com',
    perfil: 'Gestor',
    empresas: 'Orbit Tech',
    status: 'Ativo',
  },
  {
    nome: 'Lívia Andrade',
    email: 'livia.andrade@orbit.com',
    perfil: 'Analista',
    empresas: 'Space Labs',
    status: 'Inativo',
  },
]

export default function ConfiguracoesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Gestão de usuários"
        description="Controle usuários, perfis e empresas permitidas."
        actions={<Button>Novo Usuário</Button>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <Input placeholder="Buscar por nome ou email" />
          <Select>
            <option>Todos os perfis</option>
            <option>Admin</option>
            <option>Gestor</option>
            <option>Analista</option>
          </Select>
          <Select>
            <option>Todos os status</option>
            <option>Ativo</option>
            <option>Inativo</option>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Usuários</CardTitle>
          <p className="text-sm text-slate-500">Mock de gestão de usuários com empresas por perfil.</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto rounded-lg border">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3">Nome</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Perfil</th>
                  <th className="px-4 py-3">Empresas com acesso</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {usuarios.map((user) => (
                  <tr key={user.email} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">{user.nome}</td>
                    <td className="px-4 py-3 text-slate-700">{user.email}</td>
                    <td className="px-4 py-3 text-slate-700">{user.perfil}</td>
                    <td className="px-4 py-3 text-slate-700">{user.empresas}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={user.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm">
                          Editar
                        </Button>
                        <Button variant="outline" size="sm">
                          {user.status === 'Ativo' ? 'Inativar' : 'Ativar'}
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
