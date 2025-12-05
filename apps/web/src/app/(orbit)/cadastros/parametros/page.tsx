'use client'

import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

export default function ParametrosPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Parâmetros por empresa"
        description="Defina encargos, provisões e outros parâmetros com vigência controlada."
        actions={<Button>Nova vigência</Button>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Filtro por empresa</CardTitle>
          <p className="text-sm text-slate-500">Selecione a empresa para visualizar ou editar parâmetros.</p>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <Select>
            <option>Orbit Tech</option>
            <option>Space Labs</option>
          </Select>
          <Input type="date" aria-label="Data de início" />
          <Input placeholder="Buscar vigência" />
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Encargos</CardTitle>
            <p className="text-sm text-slate-500">Percentuais aplicados sobre a folha.</p>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="INSS Patronal %" defaultValue="20%" />
            <Input placeholder="RAT %" defaultValue="1%" />
            <Input placeholder="FAP %" defaultValue="0,90%" />
            <Input placeholder="Terceiros %" defaultValue="5,8%" />
            <Input placeholder="FGTS %" defaultValue="8%" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Provisões</CardTitle>
            <p className="text-sm text-slate-500">Reservas para férias, 13º e multas.</p>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Férias %" defaultValue="8,33%" />
            <Input placeholder="1/3 Férias %" defaultValue="2,77%" />
            <Input placeholder="13º %" defaultValue="8,33%" />
            <Input placeholder="FGTS s/ provisões %" defaultValue="0,66%" />
            <Input placeholder="Multa FGTS %" defaultValue="4%" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Outros</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <Input placeholder="Divisor de Horas" defaultValue="220" />
          <Input placeholder="Mensalidade Saúde" defaultValue="R$ 680,00" />
          <Input placeholder="Mensalidade Odonto" defaultValue="R$ 48,00" />
        </CardContent>
        <div className="flex justify-end gap-2 border-t bg-slate-50 px-6 py-4">
          <Button variant="outline">Cancelar</Button>
          <Button>Salvar parâmetros</Button>
        </div>
      </Card>
    </div>
  )
}
