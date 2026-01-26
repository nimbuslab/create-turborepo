# create-turborepo

Template monorepo pronto para producao com Turborepo, Next.js 16 e pacotes compartilhados.

[Read in English](../README.md)

## Stack

- **Turborepo** - Sistema de build de alta performance para monorepos
- **Next.js 16** - App Router, Server Components, Turbopack
- **React 19** - Recursos mais recentes e melhorias de performance
- **Tailwind CSS 4** - CSS utilitario
- **TypeScript** - Tipagem completa com modo strict
- **Bun** - Runtime JavaScript e gerenciador de pacotes rapido

## O que tem dentro

### Apps

- `apps/web` - Aplicacao Next.js principal (porta 3000)
- `apps/docs` - Site de documentacao (porta 3001)

### Packages

- `packages/ui` - Componentes React compartilhados
- `packages/config-typescript` - Configuracoes TypeScript compartilhadas
- `packages/config-eslint` - Configuracoes ESLint compartilhadas

## Inicio Rapido

```bash
# Criar novo projeto
bunx @nimbuslab/create-turborepo meu-monorepo

# Navegar para o projeto
cd meu-monorepo

# Instalar dependencias
bun install

# Iniciar todas as apps em desenvolvimento
bun dev
```

## Estrutura do Projeto

```
meu-monorepo/
├── apps/
│   ├── web/              # App web principal
│   │   ├── src/app/
│   │   └── package.json
│   └── docs/             # App de documentacao
│       ├── src/app/
│       └── package.json
├── packages/
│   ├── ui/               # Componentes compartilhados
│   │   └── src/
│   ├── config-typescript/  # Configs TS
│   └── config-eslint/      # Configs ESLint
├── turbo.json            # Config do Turborepo
└── package.json          # package.json raiz
```

## Scripts Disponiveis

```bash
bun dev         # Iniciar todas as apps em desenvolvimento
bun build       # Build de todas as apps e packages
bun lint        # Lint de todas as apps e packages
bun typecheck   # Verificar tipos de todas as apps e packages
bun clean       # Limpar outputs de build
bun format      # Formatar codigo com Prettier
```

## Usando Componentes Compartilhados

Importe componentes de `@repo/ui` em qualquer app:

```tsx
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";

export default function Page() {
  return (
    <Card>
      <Button>Clique aqui</Button>
    </Card>
  );
}
```

## Adicionando uma Nova App

1. Crie um novo diretorio em `apps/`
2. Adicione `package.json` com dependencias do workspace
3. Configure TypeScript com `@repo/typescript-config`
4. Configure ESLint com `@repo/eslint-config`

## Adicionando um Novo Package

1. Crie um novo diretorio em `packages/`
2. Adicione `package.json` com exports adequados
3. Adicione a outros packages/apps conforme necessario

## Cache Remoto

Turborepo suporta cache remoto para builds mais rapidos:

```bash
bunx turbo login
bunx turbo link
```

## Deploy

Cada app pode ser deployada independentemente:

```bash
# Build de app especifica
turbo build --filter=@repo/web

# Deploy na Vercel
cd apps/web && bunx vercel
```

## Licenca

Licenca MIT - veja [LICENSE](../LICENSE) para detalhes.

---

Feito com cuidado no Brasil por [nimbuslab](https://nimbuslab.com.br)
