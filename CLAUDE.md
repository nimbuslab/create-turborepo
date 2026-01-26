# create-turborepo

Monorepo template with Turborepo, Next.js 16, and shared packages.

## Quick Start

```bash
bun install
bun dev      # Start all apps
```

## Stack

- **Monorepo:** Turborepo
- **Framework:** Next.js 16 (App Router)
- **Package Manager:** Bun (workspaces)
- **Styling:** Tailwind CSS 4
- **Components:** Shared UI package

## Structure

```
apps/
├── web/              # Main web app (port 3000)
└── docs/             # Documentation site (port 3001)
packages/
├── ui/               # Shared UI components
├── config-typescript/# Shared TypeScript config
└── config-eslint/    # Shared ESLint config
```

## Commands

```bash
# Development
bun dev              # Start all apps
bun dev --filter web # Start only web app

# Build
bun build            # Build all
bun build --filter web

# Lint
bun lint             # Lint all
bun typecheck        # Type check all
```

## Adding a New App

1. Create folder in `apps/`
2. Add `package.json` with workspace deps
3. Configure in `turbo.json` if needed

```bash
cd apps
bunx create-next-app@latest my-app
```

## Adding Shared Packages

1. Create folder in `packages/`
2. Add `package.json` with `"name": "@repo/package-name"`
3. Export in `src/index.ts`
4. Use in apps: `import { Component } from "@repo/package-name"`

## Using Shared UI

```tsx
import { Button, Card } from "@repo/ui";

export default function Page() {
  return (
    <Card>
      <Button>Click me</Button>
    </Card>
  );
}
```

## Conventions

- Apps in `apps/`
- Shared code in `packages/`
- Package names prefixed with `@repo/`
- Use `bun` for all operations
- Turborepo handles caching

## Resources

- [Turborepo Docs](https://turbo.build/repo/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [Bun Workspaces](https://bun.sh/docs/install/workspaces)
