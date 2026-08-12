<div align="center">

# create-turborepo

**Template de monorepo com Turborepo, Next.js 16 e packages compartilhados.**
Duas apps consumindo a mesma biblioteca de componentes, com configs de TypeScript e ESLint reaproveitadas.

[![CI](https://img.shields.io/github/actions/workflow/status/nimbuslab/create-turborepo/ci.yml?branch=main&color=FF5500&label=CI)](https://github.com/nimbuslab/create-turborepo/actions/workflows/ci.yml)
[![license](https://img.shields.io/github/license/nimbuslab/create-turborepo?color=FF5500)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.3-FF5500)](https://nextjs.org/)
[![Turborepo](https://img.shields.io/badge/Turborepo-2.10-FF5500)](https://turborepo.com/)
[![Bun](https://img.shields.io/badge/Bun-1.3-FF5500)](https://bun.sh/)

[Instalação](#instalação) · [Quick start](#quick-start) · [Estrutura](#estrutura-do-projeto) · [Scripts](#scripts-disponíveis) · [Roadmap](#roadmap)

</div>

---

## Por que este template

- **Duas apps compartilhando código de verdade**: `web` e `docs` importam o mesmo `@repo/ui`, então o template já exercita o problema que um monorepo existe para resolver, em vez de deixar a integração como exercício
- **Tailwind CSS 4 configurado para monorepo**: o PostCSS varre a raiz do workspace e o `@source` alcança `packages/ui`. É a parte que costuma quebrar em silêncio, com o componente renderizando sem estilo
- **Configs compartilhadas em packages próprios**: TypeScript e ESLint são herdados por todas as apps, sem copiar arquivo entre pastas
- **TypeScript strict de verdade**: `noUncheckedIndexedAccess`, `verbatimModuleSyntax` e `isolatedModules` ligados na config base
- **Lockfile versionado**: `bun install --frozen-lockfile` reproduz exatamente as versões validadas
- **CI desde o primeiro commit**: typecheck, lint e build em pull request e em push na `main`

## Instalação

Pelo CLI da nimbuslab:

```bash
bunx @nimbuslab/cli create meu-monorepo --turborepo
cd meu-monorepo
```

Ou copiando o template direto, sem histórico do Git:

```bash
bunx degit nimbuslab/create-turborepo meu-monorepo
cd meu-monorepo
```

Este repositório é um template, não um pacote npm. Não existe `bunx @nimbuslab/create-turborepo`.

## Quick start

```bash
bun install
bun run dev
```

| App  | URL                   | Pacote       |
| ---- | --------------------- | ------------ |
| web  | http://localhost:3000 | `@repo/web`  |
| docs | http://localhost:3001 | `@repo/docs` |

As duas sobem juntas. `apps/web/src/app/page.tsx` já importa `Button` e `Card` de `@repo/ui`, então editar `packages/ui/src/button.tsx` reflete nas duas apps sem passo de build.

## Stack

| Tecnologia                                    | Versão | Papel                                        |
| --------------------------------------------- | ------ | -------------------------------------------- |
| [Turborepo](https://turborepo.com/)           | 2.10   | Orquestração de tasks e cache de build       |
| [Next.js](https://nextjs.org/)                | 16.3   | App Router, Server Components, Turbopack     |
| [React](https://react.dev/)                   | 19.2   | Biblioteca de interface                      |
| [Tailwind CSS](https://tailwindcss.com/)      | 4.3    | Estilização                                  |
| [TypeScript](https://www.typescriptlang.org/) | 5.9    | Tipagem em modo strict                       |
| [Bun](https://bun.sh/)                        | 1.3.14 | Runtime, gerenciador de pacotes e workspaces |

As versões acima são as congeladas no `bun.lock`. O campo `packageManager` do `package.json` fixa `bun@1.3.14`, a mesma versão usada pela CI.

## Estrutura do projeto

```
meu-monorepo/
├── apps/
│   ├── web/                     # App principal, porta 3000
│   │   ├── src/app/
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── eslint.config.mjs
│   │   ├── next.config.ts
│   │   ├── postcss.config.mjs
│   │   ├── tsconfig.json
│   │   └── package.json         # @repo/web
│   └── docs/                    # Site de documentação, porta 3001
│       └── ...                  # mesma estrutura de apps/web
├── packages/
│   ├── ui/                      # @repo/ui
│   │   ├── src/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── styles.css
│   │   ├── eslint.config.mjs
│   │   └── package.json
│   ├── config-typescript/       # @repo/typescript-config
│   │   ├── base.json
│   │   ├── nextjs.json
│   │   ├── react-library.json
│   │   └── package.json
│   └── config-eslint/           # @repo/eslint-config
│       ├── base.js
│       ├── nextjs.js
│       ├── react.js
│       ├── ignores.js
│       └── package.json
├── .github/workflows/ci.yml
├── turbo.json
├── package.json
└── bun.lock
```

O nome da pasta e o nome do pacote são diferentes de propósito nas configs: a pasta é `config-typescript` e o pacote é `@repo/typescript-config`. Nos `import` e nos `extends` vale sempre o nome do pacote.

## Como as peças se conectam

Esta é a parte não óbvia do template. Três ajustes fazem `@repo/ui` funcionar dentro das apps, e sem os três o componente renderiza sem estilo ou nem compila.

**1. As apps transpilam o package.** `apps/web/next.config.ts` e `apps/docs/next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/ui"],
};

export default nextConfig;
```

É isso que permite ao `@repo/ui` exportar `.tsx` cru, sem etapa de build própria.

**2. O PostCSS varre a partir da raiz do workspace.** `apps/web/postcss.config.mjs` aponta o Tailwind para o diretório acima da app, senão ele nunca enxerga `packages/ui`:

```js
"@tailwindcss/postcss": {
  base: path.resolve(__dirname, "../../"),
}
```

**3. O CSS declara onde procurar as classes.** `apps/web/src/app/globals.css`:

```css
@import "tailwindcss";
@import "@repo/ui/styles.css";

@source "../../../../packages/ui/src";
```

Ao criar uma app nova, replique os três. É o passo que mais custa tempo quando esquecido, porque nada falha: os componentes aparecem, só que sem estilo.

## Packages compartilhados

| Pacote                    | Diretório                    | Subpaths exportados                              |
| ------------------------- | ---------------------------- | ------------------------------------------------ |
| `@repo/ui`                | `packages/ui`                | `./button`, `./card`, `./styles.css`             |
| `@repo/typescript-config` | `packages/config-typescript` | `base.json`, `nextjs.json`, `react-library.json` |
| `@repo/eslint-config`     | `packages/config-eslint`     | `./base`, `./nextjs`, `./react`                  |

### Importar componentes

O `@repo/ui` não tem export raiz. Importe sempre pelo subpath, que é o que mantém o tree-shaking honesto:

```tsx
// apps/web/src/app/page.tsx
import { Button } from "@repo/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";

export default function Home() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Componentes compartilhados</CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="primary">Começar</Button>
      </CardContent>
    </Card>
  );
}
```

`import { Button } from "@repo/ui"` não funciona e falha com `ERR_PACKAGE_PATH_NOT_EXPORTED`.

### Estender a config de TypeScript

```json
// apps/web/tsconfig.json
{
  "extends": "@repo/typescript-config/nextjs.json",
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Use `nextjs.json` em apps Next e `react-library.json` em packages de componentes.

### Usar a config de ESLint

O projeto usa flat config. Não existe `.eslintrc.js`:

```js
// apps/web/eslint.config.mjs
import config from "@repo/eslint-config/nextjs";

export default config;
```

Use `/nextjs` em apps Next, `/react` em packages de componentes e `/base` em código sem React.

## Scripts disponíveis

```bash
bun run dev        # sobe todas as apps em desenvolvimento
bun run build      # build de todas as apps
bun run lint       # ESLint em todo o workspace
bun run typecheck  # tsc --noEmit em todo o workspace
bun run format     # formata com Prettier
bun run clean      # apaga artefatos de build e node_modules
```

Sempre `bun run build`, nunca `bun build`. O `bun build` é o bundler nativo do Bun e falha com `error: Missing entrypoints`, ignorando o script do `package.json`. Isso vale para qualquer nome de script que colida com um comando embutido do Bun.

### Rodar em um pacote específico

O filtro do Turborepo usa o nome do pacote, não o nome da pasta:

```bash
bun run dev --filter=@repo/web
bun run build --filter=@repo/docs
bun run lint --filter=@repo/ui
```

`--filter=web` não casa com nada, porque o pacote se chama `@repo/web`.

### Adicionar dependências

```bash
# em uma app ou package: rode de dentro da pasta
cd apps/web && bun add zod

# na raiz do workspace
bun add -D prettier
```

O `bun add` não aceita `--filter`.

## Adicionando uma nova app

1. Crie a pasta em `apps/`
2. Nomeie o pacote como `@repo/<nome>` no `package.json` e adicione `"@repo/ui": "workspace:*"` nas dependências
3. Aponte o `tsconfig.json` para `@repo/typescript-config/nextjs.json`
4. Crie o `eslint.config.mjs` reexportando `@repo/eslint-config/nextjs`
5. Replique os três ajustes de [Como as peças se conectam](#como-as-peças-se-conectam)
6. Escolha uma porta livre no script `dev`
7. Rode `bun install` na raiz para registrar o workspace

O `turbo.json` não precisa de alteração: as tasks `dev`, `build`, `lint` e `typecheck` já valem para qualquer pacote que declare o script correspondente.

## Adicionando um novo package

```bash
mkdir -p packages/meu-package/src
```

```json
// packages/meu-package/package.json
{
  "name": "@repo/meu-package",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "exports": {
    "./cliente": "./src/cliente.ts"
  },
  "scripts": {
    "typecheck": "tsc --noEmit",
    "lint": "eslint ."
  }
}
```

Depois adicione `"@repo/meu-package": "workspace:*"` na app que vai consumir e rode `bun install` na raiz. Se o package exportar `.tsx`, inclua o nome dele em `transpilePackages` no `next.config.ts` da app.

## Cache do Turborepo

O Turborepo grava a saída das tasks em `.turbo` e reaproveita quando nada mudou. Uma execução servida do cache aparece assim:

```
@repo/web:build: cache hit, replaying logs
```

Os arquivos considerados na chave de cache e as saídas gravadas estão em `turbo.json`, na chave `tasks`. Turborepo 2 usa `tasks`; `pipeline` é a chave do Turborepo 1 e quebra neste projeto.

Para compartilhar cache entre máquinas e com a CI:

```bash
bunx turbo login
bunx turbo link
```

## Deploy

Cada app é deployada de forma independente. Na Vercel:

1. Importe o repositório
2. Defina **Root Directory** como `apps/web` (ou `apps/docs`)
3. A Vercel detecta o Turborepo e o Bun sozinha

As variáveis de ambiente ficam no escopo de cada app.

## Roadmap

- [x] Duas apps compartilhando o mesmo pacote de UI
- [x] Configs de TypeScript e ESLint compartilhadas
- [x] Lockfile versionado e `bun install --frozen-lockfile` reprodutível
- [x] CI de typecheck, lint e build
- [ ] `output: "standalone"` e Dockerfile validado em build real
- [ ] Verificação de formatação na CI
- [ ] Exemplo de package sem React, para código compartilhado de domínio

## Contribuindo

Este template é mantido pela equipe da nimbuslab. Correções de bug com reprodução clara são sempre bem-vindas; mudanças de estrutura entram por convite.

Veja [CONTRIBUTING.md](./CONTRIBUTING.md) para o fluxo completo e [SECURITY.md](./SECURITY.md) para reportar vulnerabilidade.

Bugs e sugestões: [issues](https://github.com/nimbuslab/create-turborepo/issues).

## Licença

[MIT](./LICENSE) © [nimbuslab](https://nimbuslab.com.br)

<div align="center">

Construído em Brasília, DF, Brasil

</div>
