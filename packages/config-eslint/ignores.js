/**
 * Caminhos que o ESLint nunca deve analisar.
 *
 * O flat config do ESLint 9 só ignora `node_modules` e `.git` por padrão, então
 * saída de build precisa ser listada aqui. Sem isto, `eslint .` analisa o
 * bundle gerado pelo Next em `.next/` e acusa milhares de erros falsos.
 */
export const ignores = [
  "**/node_modules/**",
  "**/.next/**",
  "**/.turbo/**",
  "**/dist/**",
  "**/build/**",
  "**/coverage/**",
  "**/next-env.d.ts",
];
