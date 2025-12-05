# Prompt para Lovable - Sistema de Gestão de Custos de Funcionários

Cole o conteúdo abaixo no Lovable para gerar a estrutura base completa da aplicação "ORBIT Custos".

---

## Prompt

```
Crie uma aplicação web completa chamada "ORBIT Custos" para gestão de custos de funcionários.

## Stack Técnica
- React + TypeScript
- Tailwind CSS
- Shadcn/ui para componentes
- Supabase para backend (auth + database)
- React Router para navegação
- React Query para gerenciamento de estado

## Estrutura de Páginas

### 1. Autenticação
- Login com email/senha
- Recuperação de senha
- Layout limpo e profissional

### 2. Layout Principal (após login)
- Sidebar colapsável com menu de navegação
- Header com nome do usuário e logout
- Área de conteúdo principal
- Design responsivo (mobile-friendly)

### 3. Dashboard (página inicial)
- Cards com resumo: Total de Funcionários, Custo Total do Mês, Custo Médio por Funcionário
- Gráfico de linha: Evolução do custo total (últimos 6 meses)
- Gráfico de pizza: Distribuição por categoria (Salários, Encargos, Benefícios, Provisões)
- Filtro por empresa e período

### 4. Cadastros (submenu)

#### 4.1 Empresas (/cadastros/empresas)
- Tabela com: Nome Fantasia, CNPJ, Regime Tributário, Status (Ativo/Inativo)
- Botão "Nova Empresa"
- Modal/página de cadastro com campos: Razão Social, Nome Fantasia, CNPJ (com máscara), Regime Tributário (Simples/Presumido/Real)
- Ações: Editar, Inativar

#### 4.2 Departamentos (/cadastros/departamentos)
- Filtro por empresa
- Tabela com: Nome, Empresa, Status
- CRUD completo com modal

#### 4.3 Cargos (/cadastros/cargos)
- Filtro por empresa
- Tabela com: Nome, Empresa, Status
- CRUD completo com modal

#### 4.4 Funcionários (/cadastros/funcionarios)
- Filtro por empresa e status
- Tabela com: Nome, CPF, Cargo, Departamento, Salário Atual, Status
- Página de cadastro/edição com abas:
  - Aba "Dados Básicos": Nome, CPF (máscara), Empresa, Departamento, Cargo, Data Admissão, Data Demissão
  - Aba "Remuneração": Salário Base (com histórico), Tipo Comissão (Nenhum/Fixo/Percentual), Adicional HE Folha %, Adicional HE Fora %
  - Aba "Benefícios": Mensalidade Saúde, Mensalidade Odonto, VT Diário, VA/VR Mensal, Outros

#### 4.5 Parâmetros (/cadastros/parametros)
- Filtro por empresa
- Formulário com campos agrupados:
  - Seção "Encargos": INSS Patronal %, RAT %, FAP %, Terceiros %, FGTS %
  - Seção "Provisões": Férias %, 1/3 Férias %, 13º %, Multa FGTS %
  - Seção "Outros": Divisor de Horas
- Campos numéricos com formato percentual
- Vigência (Data Início)

### 5. Lançamentos (/lancamentos)
- Seletor de Empresa e Competência (mês/ano)
- Indicador de status da competência (Aberta/Fechada)
- Tabela editável inline com colunas:
  - Funcionário (fixo)
  - Salário Base (fixo, apenas exibição)
  - Qtd HE Folha (editável)
  - Qtd HE Fora (editável)
  - Comissão R$ (editável)
  - Comissão c/ Encargos? (checkbox)
  - Copart. Saúde (editável)
  - Copart. Odonto (editável)
  - Bonificação (editável)
  - Descontos (editável)
- Botão "Salvar Alterações"
- Botão "Fechar Competência" (apenas admin)

### 6. Consultas (submenu)

#### 6.1 Custo Individual (/consultas/individual)
- Filtros: Empresa, Funcionário, Período (de/até)
- Tabela detalhada com todas as colunas de custo
- Totalizadores no rodapé
- Botão exportar Excel

#### 6.2 Custo Consolidado (/consultas/consolidado)
- Filtros: Empresa, Período
- Visão agrupada por categoria:
  - Remuneração (Salários, HE Folha, HE Fora, Comissões)
  - Encargos (INSS, RAT, FAP, Terceiros, FGTS)
  - Provisões (Férias, 1/3, 13º, FGTS s/ provisões, Multa)
  - Benefícios (Saúde, Odonto, VT, VA/VR, Outros)
- Colunas: Custo Folha, Custo Fora, Total
- Botão exportar Excel

#### 6.3 Provisões (/consultas/provisoes)
- Filtros: Empresa, Funcionário
- Tabela com saldos acumulados: Férias, 13º, FGTS, Multa FGTS
- Gráfico de evolução do passivo

### 7. Configurações (/configuracoes)
- Gestão de usuários (apenas admin)
- Tabela: Nome, Email, Perfil, Empresas com acesso
- CRUD de usuários

## Componentes Reutilizáveis
- DataTable: Tabela com ordenação, paginação e busca
- PageHeader: Título da página + breadcrumb + ações
- StatCard: Card de estatística para dashboard
- FormField: Campo de formulário com label e validação
- Modal: Modal genérico para CRUD
- MoneyInput: Input com formatação de moeda brasileira (R$)
- PercentInput: Input com formatação percentual
- CPFInput: Input com máscara de CPF
- CNPJInput: Input com máscara de CNPJ
- DatePicker: Seletor de data
- MonthPicker: Seletor de mês/ano para competência
- StatusBadge: Badge colorido para status (Ativo/Inativo, Aberta/Fechada)

## Configuração Supabase
Crie o client do Supabase com variáveis de ambiente:
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY

## Estilo Visual
- Tema claro como padrão
- Cores principais: Azul corporativo (#1e40af) para ações primárias
- Verde para status positivo, Vermelho para negativo
- Tipografia limpa e profissional
- Espaçamento consistente
- Cards com sombra sutil

## Observações Importantes
- Todos os valores monetários em formato brasileiro (R$ 1.234,56)
- Todas as datas em formato brasileiro (dd/mm/yyyy)
- Campos obrigatórios com indicador visual (*)
- Mensagens de feedback para ações (toast notifications)
- Loading states em todas as operações assíncronas
- Tratamento de erros com mensagens amigáveis
- Formulários com validação antes de submit

Gere a estrutura completa com todas as páginas, componentes e navegação funcionando. Use dados mockados para demonstração inicial.
```

---

## Próximos Passos Após Gerar no Lovable

1. **Conectar Supabase**: Criar projeto no Supabase e configurar as variáveis de ambiente
2. **Criar tabelas**: Rodar o SQL que preparamos para criar a estrutura do banco
3. **Substituir mocks**: Trocar dados mockados por chamadas reais ao Supabase
4. **Implementar auth**: Conectar login/logout com Supabase Auth
5. **Ajustar cálculos**: Implementar a lógica de cálculo de custos

---

## Dicas para o Lovable

- Se o resultado ficar incompleto, peça para "continuar gerando as páginas que faltam"
- Se alguma página ficar simples demais, peça para "melhorar a página X com mais detalhes"
- Salve o projeto antes de fazer alterações grandes
- Use o chat do Lovable para ajustes pontuais

---

## SQL do Supabase (para usar depois)

O SQL completo das tabelas está em arquivo separado. Após gerar o frontend no Lovable:

1. Acesse seu projeto Supabase
2. Vá em SQL Editor
3. Cole e execute o SQL das tabelas
4. Configure as políticas de RLS
5. Atualize o frontend para usar dados reais
