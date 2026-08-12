# Política de segurança

## Escopo

O `create-turborepo` é um **template de projeto**: o código deste repositório é copiado para dentro do projeto de quem o usa. Ele não é publicado como pacote no npm e não roda como serviço.

Na prática isso significa duas categorias distintas de problema:

- **Vulnerabilidade nas dependências do template.** As versões que o template declara e congela no `bun.lock` viram o ponto de partida de todo projeto criado a partir dele. Um piso de versão desatualizado aqui se propaga para todos os projetos derivados.
- **Falha no código de exemplo.** Configuração insegura nas apps ou nos packages compartilhados que seria copiada sem revisão.

Ambas são tratadas como problemas de segurança deste repositório.

## Versões suportadas

Só a branch `main` recebe correções. Não há releases versionadas nem backports: o template é consumido pelo estado atual da `main`.

| Versão                   | Suporte |
| ------------------------ | ------- |
| `main`                   | Sim     |
| Qualquer commit anterior | Não     |

## Como reportar

**Não abra issue pública para vulnerabilidade.**

Envie um email para `contato@nimbuslab.com.br` com o assunto começando por `[security] create-turborepo`. Inclua:

- Descrição da falha e o impacto que você enxerga
- Passos para reproduzir, ou o pacote e a versão afetados
- Qualquer sugestão de correção que você já tenha

Retornamos o recebimento em até 5 dias úteis. Se confirmarmos a falha, a correção entra na `main` por pull request e o relato é creditado, salvo pedido em contrário.

Para bugs que não são de segurança, use as [issues](https://github.com/nimbuslab/create-turborepo/issues) normalmente.

## Atualização de dependências

Ao usar este template, trate o `bun.lock` copiado como um retrato do dia em que você criou o projeto. Rode `bun update` e revise os avisos de segurança do seu próprio repositório, porque a partir da cópia a manutenção passa a ser sua.
