# create-turborepo

A production-ready monorepo template with Turborepo, Next.js 16, and shared packages.

[Leia em Portugues](./docs/README.pt-BR.md)

## Stack

- **Turborepo** - High-performance build system for monorepos
- **Next.js 16** - App Router, Server Components, Turbopack
- **React 19** - Latest features and performance improvements
- **Tailwind CSS 4** - Utility-first CSS
- **TypeScript** - Full type safety with strict mode
- **Bun** - Fast JavaScript runtime and package manager

## What's Inside

### Apps

- `apps/web` - Main Next.js application (port 3000)
- `apps/docs` - Documentation site (port 3001)

### Packages

- `packages/ui` - Shared React components
- `packages/config-typescript` - Shared TypeScript configurations
- `packages/config-eslint` - Shared ESLint configurations

## Quick Start

```bash
# Create a new project
bunx @nimbuslab/create-turborepo my-monorepo

# Navigate to project
cd my-monorepo

# Install dependencies
bun install

# Start all apps in development
bun dev
```

## Project Structure

```
my-monorepo/
├── apps/
│   ├── web/              # Main web app
│   │   ├── src/app/
│   │   └── package.json
│   └── docs/             # Documentation app
│       ├── src/app/
│       └── package.json
├── packages/
│   ├── ui/               # Shared components
│   │   └── src/
│   ├── config-typescript/  # TS configs
│   └── config-eslint/      # ESLint configs
├── turbo.json            # Turborepo config
└── package.json          # Root package.json
```

## Available Scripts

```bash
bun dev         # Start all apps in development
bun build       # Build all apps and packages
bun lint        # Lint all apps and packages
bun typecheck   # Type check all apps and packages
bun clean       # Clean all build outputs
bun format      # Format code with Prettier
```

## Using Shared Components

Import components from `@repo/ui` in any app:

```tsx
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";

export default function Page() {
  return (
    <Card>
      <Button>Click me</Button>
    </Card>
  );
}
```

## Adding a New App

1. Create a new directory in `apps/`
2. Add `package.json` with workspace dependencies
3. Configure TypeScript with `@repo/typescript-config`
4. Configure ESLint with `@repo/eslint-config`

## Adding a New Package

1. Create a new directory in `packages/`
2. Add `package.json` with proper exports
3. Add to other packages/apps as needed

## Remote Caching

Turborepo supports remote caching for faster builds:

```bash
bunx turbo login
bunx turbo link
```

## Deployment

Each app can be deployed independently:

```bash
# Build specific app
turbo build --filter=@repo/web

# Deploy to Vercel
cd apps/web && bunx vercel
```

## License

MIT License - see [LICENSE](./LICENSE) for details.

---

Made with care in Brazil by [nimbuslab](https://nimbuslab.com.br)
