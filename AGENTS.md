# AGENTS.md

Contexto para assistentes de código que trabalham neste monorepo. Segue o padrão aberto [agents.md](https://agents.md/).

## O que é este repositório

Template de monorepo com Turborepo, Next.js 16 e packages compartilhados. Duas apps (`web` e `docs`) consomem a mesma biblioteca de componentes `@repo/ui`.

## Ambiente

Use `bun` para tudo. Nunca npm, yarn ou pnpm. A versão fixada em `packageManager` é `bun@1.3.14`, a mesma da CI.

```bash
bun install
```

## Comandos

```bash
bun run dev        # sobe todas as apps
bun run build      # build de todas as apps
bun run lint       # ESLint em todo o workspace
bun run typecheck  # tsc --noEmit em todo o workspace
bun run format     # Prettier
bun run clean      # apaga artefatos de build e node_modules
```

**Sempre `bun run <script>`, nunca `bun <script>`.** `bun build` aciona o bundler nativo do Bun e falha com `error: Missing entrypoints`, ignorando o script do `package.json`.

Para um pacote específico, o filtro do Turborepo usa o nome do pacote, não o da pasta:

```bash
bun run build --filter=@repo/web
bun run lint --filter=@repo/ui
```

`--filter=web` não casa com nada.

## Antes de encerrar qualquer tarefa

Rode a mesma sequência da CI e garanta que os quatro passam:

```bash
bun install --frozen-lockfile
bun run typecheck
bun run lint
bun run build
```

## Estrutura

```
apps/
├── web/                  # @repo/web, porta 3000
└── docs/                 # @repo/docs, porta 3001
packages/
├── ui/                   # @repo/ui
├── config-typescript/    # @repo/typescript-config
└── config-eslint/        # @repo/eslint-config
```

Atenção: o nome da pasta e o nome do pacote são diferentes nas duas configs. A pasta é `config-typescript`, o pacote é `@repo/typescript-config`. Em `import` e `extends`, vale o nome do pacote.

## Usando o @repo/ui

O pacote **não tem export raiz**. Importe pelo subpath:

```tsx
import { Button } from "@repo/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
```

`import { Button } from "@repo/ui"` falha com `ERR_PACKAGE_PATH_NOT_EXPORTED`. Os subpaths existentes são `./button`, `./card` e `./styles.css`. Não existe `src/index.ts` neste pacote.

Ao adicionar um componente novo, crie o arquivo em `packages/ui/src/` e registre o subpath correspondente em `exports`, no `package.json` do pacote.

## O que faz o monorepo funcionar

Três ajustes conectam o `@repo/ui` às apps. Ao criar uma app nova, replique os três, senão os componentes renderizam sem estilo:

1. `transpilePackages: ["@repo/ui"]` no `next.config.ts` da app, que permite consumir `.tsx` cru sem build do pacote
2. `base: path.resolve(__dirname, "../../")` no `postcss.config.mjs`, para o Tailwind varrer a partir da raiz do workspace
3. `@source "../../../../packages/ui/src"` no `globals.css`, para o Tailwind coletar as classes usadas dentro do pacote

## Configs compartilhadas

TypeScript, em `tsconfig.json`:

```json
{ "extends": "@repo/typescript-config/nextjs.json" }
```

Presets: `base.json`, `nextjs.json`, `react-library.json`.

ESLint em flat config, em `eslint.config.mjs`. Não existe `.eslintrc.js`:

```js
import config from "@repo/eslint-config/nextjs";

export default config;
```

Presets: `./base`, `./nextjs`, `./react`. Caminhos ignorados ficam centralizados em `packages/config-eslint/ignores.js`.

## Convenções

- TypeScript em modo strict, sem `any`
- Componentes React em PascalCase, arquivos em kebab-case
- Named exports nos packages compartilhados, nunca default export
- Estilização com Tailwind CSS
- Pacotes internos usam o prefixo `@repo/`
- Tasks do Turborepo ficam em `turbo.json`, na chave `tasks`. `pipeline` é Turborepo 1 e quebra aqui

## Dependências

O `bun.lock` é versionado. Toda mudança de dependência precisa incluir o lockfile atualizado no mesmo commit, senão o `bun install --frozen-lockfile` da CI quebra.

Rode `bun add` de dentro da pasta do app ou do package. O `bun add` não aceita `--filter`.

## Commits

Conventional Commits em português brasileiro, com acentuação correta:

```
tipo(escopo): descrição do que o commit faz
```

Sem emojis. Sem assinatura de ferramentas ou de assistentes de IA. Um assunto por commit.

## Documentação relacionada

- [README.md](./README.md) para o guia completo
- [CONTRIBUTING.md](./CONTRIBUTING.md) para o fluxo de contribuição
- [SECURITY.md](./SECURITY.md) para reportar vulnerabilidade
