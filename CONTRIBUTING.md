# Contribuindo com o create-turborepo

Este template é mantido pela equipe da **nimbuslab**. Contribuições externas são bem-vindas, mas o projeto segue uma direção interna específica, alinhada com os produtos da nimbuslab e com os clientes atendidos.

## Como contribuir

### Reportar bugs ou sugerir melhorias

Abra uma [issue](https://github.com/nimbuslab/create-turborepo/issues). Inclua:

- Versão do Bun (`bun --version`) e do Node (`node --version`)
- Sistema operacional
- O comando que você executou e a saída completa do erro
- O que você esperava que acontecesse

Este repositório não usa Discussions. Issues é o canal único.

### Pull requests

- **Correções de bug** com reprodução clara são sempre bem-vindas
- **Novas apps, novos packages ou mudanças de estrutura** geralmente entram só por convite. Abra uma issue antes de implementar
- **Melhorias de documentação e de tipos** são sempre bem-vindas

## Setup local

```bash
git clone git@github.com:nimbuslab/create-turborepo.git
cd create-turborepo
bun install
```

Antes de abrir o PR, rode a mesma sequência que a CI executa:

```bash
bun install --frozen-lockfile
bun run typecheck
bun run lint
bun run build
```

Os quatro comandos precisam passar. PRs com CI vermelha não são mesclados.

## Padrões

- TypeScript em modo strict, sem `any`
- Componentes React em PascalCase, arquivos em kebab-case
- Named exports, nunca default export, nos packages compartilhados
- Estilização com Tailwind CSS
- `bun` como runtime e gerenciador de pacotes, nunca npm, yarn ou pnpm

### Dependências

O `bun.lock` é versionado. Toda mudança de dependência precisa incluir o lockfile atualizado no mesmo commit, senão o `bun install --frozen-lockfile` da CI quebra.

Ao adicionar uma dependência, rode `bun add` de dentro da pasta do app ou do package que vai usá-la. O `bun add` não aceita a flag `--filter`.

### Commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/) em português brasileiro:

```
tipo(escopo): descrição do que o commit faz
```

Tipos usados: `feat`, `fix`, `chore`, `docs`, `refactor`, `ci`, `test`.

Regras:

- A descrição diz **o que** o commit faz, não como
- Português brasileiro com acentuação correta
- Sem emojis
- Sem assinatura de ferramentas ou de assistentes de IA
- Um assunto por commit

Exemplos:

```
fix(eslint-config): declara o plugin do Next e corrige a resolução do lint
feat(ui): adiciona componente de badge ao pacote compartilhado
docs: corrige os exemplos de filtro do Turborepo no README
```

## Fluxo de branches

O trabalho converge em `develop` e é promovido para `main` por pull request. Crie sua branch a partir de `develop`:

```bash
git switch -c fix/descricao-curta origin/develop
```

Nomes de branch usam apenas `a-z`, `0-9` e hífen, sem acentos e sem maiúsculas.

## Licença

Ao contribuir, você concorda em licenciar sua contribuição sob a licença [MIT](./LICENSE).
