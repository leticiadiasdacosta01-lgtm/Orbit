'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BarChart3,
  Building2,
  CircleDollarSign,
  FolderKanban,
  Home,
  Layers,
  LogOut,
  Settings,
  Users,
} from 'lucide-react'
import { ReactNode, useMemo, useState } from 'react'

interface AppLayoutProps {
  children: ReactNode
}

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: Home },
  {
    label: 'Cadastros',
    icon: FolderKanban,
    children: [
      { label: 'Empresas', href: '/cadastros/empresas' },
      { label: 'Departamentos', href: '/cadastros/departamentos' },
      { label: 'Cargos', href: '/cadastros/cargos' },
      { label: 'Funcionários', href: '/cadastros/funcionarios' },
      { label: 'Parâmetros', href: '/cadastros/parametros' },
    ],
  },
  { label: 'Lançamentos', href: '/lancamentos', icon: CircleDollarSign },
  {
    label: 'Consultas',
    icon: BarChart3,
    children: [
      { label: 'Custo Individual', href: '/consultas/individual' },
      { label: 'Custo Consolidado', href: '/consultas/consolidado' },
      { label: 'Provisões', href: '/consultas/provisoes' },
    ],
  },
  { label: 'Configurações', href: '/configuracoes', icon: Settings },
]

export default function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  const activeSection = useMemo(() => {
    return navItems.find((item) =>
      item.children ? item.children.some((child) => pathname?.startsWith(child.href)) : pathname === item.href
    )
  }, [pathname])

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <aside
        className={`flex w-72 flex-col border-r bg-white transition-[width] duration-200 ${
          collapsed ? 'w-20' : 'w-72'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-4">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-primary">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg">OR</div>
            {!collapsed && <span className="text-lg">ORBIT Custos</span>}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="rounded-md p-1 text-slate-500 transition hover:bg-slate-100"
            aria-label="Alternar menu"
          >
            <Layers className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            if (item.children) {
              const expanded = item === activeSection
              return (
                <div key={item.label} className="space-y-1">
                  <div
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
                      expanded ? 'bg-primary/10 text-primary' : 'text-slate-600'
                    } ${collapsed ? 'justify-center' : ''}`}
                  >
                    <item.icon className="h-4 w-4" />
                    {!collapsed && <span>{item.label}</span>}
                  </div>
                  {expanded && !collapsed ? (
                    <div className="ml-2 space-y-1 border-l border-slate-100 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition ${
                            pathname === child.href
                              ? 'bg-primary/10 text-primary'
                              : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              )
            }

            const Icon = item.icon || Home
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  pathname === item.href
                    ? 'bg-primary/10 text-primary'
                    : 'text-slate-600 hover:bg-slate-100'
                } ${collapsed ? 'justify-center' : ''}`}
              >
                <Icon className="h-4 w-4" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        <div className="border-t px-4 py-4">
          <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
            {!collapsed && (
              <div>
                <p className="text-sm font-semibold">Marina Silva</p>
                <p className="text-xs text-slate-500">marina.silva@orbit.com</p>
              </div>
            )}
            <button className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100">
              <LogOut className="h-4 w-4" />
              {!collapsed && <span>Sair</span>}
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b bg-white px-6">
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <Users className="h-4 w-4" />
            <div>
              <p className="font-semibold text-slate-900">Orbit Tech</p>
              <p>Gestão de custos de funcionários</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600">
            <Building2 className="h-4 w-4" />
            <span>Empresa demo conectada</span>
          </div>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
