# create-turborepo

> Production-ready Turborepo monorepo with Next.js, shared packages, and AI-friendly documentation.

Build scalable multi-app projects with shared components, configurations, and optimized build caching. Perfect for product suites, design systems, and multi-platform applications.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/nimbuslab/create-turborepo)

[Leia em Português](./docs/README.pt-BR.md)

## Features

🚀 **Turborepo** - High-performance build system with smart caching
📦 **Multiple Apps** - Web, docs, admin - all in one repo
🎨 **Shared UI** - Component library used across apps
⚙️ **Shared Configs** - TypeScript, ESLint, Tailwind
🤖 **AI-Ready** - Auto-generated docs for AI assistants
⚡ **Fast** - Parallel execution, remote caching
🔄 **Type-Safe** - Full TypeScript across workspace

## Quick Start

### Using nimbuslab CLI (Recommended)

```bash
npx @nimbuslab/cli create my-workspace --turborepo
cd my-workspace
bun dev
```

This will:
- Clone the template
- Set up AI-friendly documentation
- Configure workspace
- Initialize Git
- Install dependencies

### Manual Setup

```bash
# Clone template
bunx degit nimbuslab/create-turborepo my-workspace
cd my-workspace

# Install dependencies
bun install

# Start all apps
bun dev
```

Apps will be available at:
- Web: [http://localhost:3000](http://localhost:3000)
- Docs: [http://localhost:3001](http://localhost:3001)

## Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Turborepo** | Latest | Monorepo build system |
| **Next.js** | 16 | App Router, Server Components |
| **React** | 19 | Latest features and performance |
| **Tailwind CSS** | 4 | Utility-first CSS |
| **TypeScript** | 5.7 | Full type safety (strict mode) |
| **Bun** | 1.0+ | Fast runtime, package manager, workspaces |

## Project Structure

```
my-workspace/
├── apps/
│   ├── web/                     # Main web application
│   │   ├── src/app/             # Next.js App Router
│   │   └── package.json
│   └── docs/                    # Documentation site
│       ├── src/app/
│       └── package.json
├── packages/
│   ├── ui/                      # Shared UI components
│   │   ├── src/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── index.ts
│   │   └── package.json         # "@repo/ui"
│   ├── config-typescript/       # Shared tsconfig
│   │   ├── base.json
│   │   ├── nextjs.json
│   │   └── package.json
│   └── config-eslint/           # Shared ESLint config
│       ├── next.js
│       ├── library.js
│       └── package.json
├── turbo.json                   # Turborepo configuration
├── package.json                 # Root package.json
└── bun.lock                     # Lockfile
```

## Available Scripts

```bash
# Development
bun dev                          # Start all apps
bun dev --filter=web             # Start only web app
bun dev --filter=docs            # Start only docs app

# Build
bun build                        # Build all apps
bun build --filter=web           # Build specific app

# Quality
bun lint                         # Lint all apps
bun lint --filter=web            # Lint specific app
bun typecheck                    # Type check all
bun clean                        # Clean all build artifacts

# Add dependencies
bun add react --filter=web       # Add to specific app
bun add -D typescript            # Add to root
```

## What's Inside

### Apps

| App | Port | Description |
|-----|------|-------------|
| **web** | 3000 | Main Next.js application |
| **docs** | 3001 | Documentation/marketing site |

### Packages

| Package | Exports | Purpose |
|---------|---------|---------|
| **@repo/ui** | Button, Card, etc | Shared React components |
| **@repo/config-typescript** | tsconfig presets | TypeScript configurations |
| **@repo/config-eslint** | ESLint presets | Lint configurations |

## Using Shared Packages

### Import Shared UI

```tsx
// apps/web/src/app/page.tsx
import { Button, Card } from "@repo/ui"

export default function Home() {
  return (
    <Card>
      <h1>Welcome!</h1>
      <Button>Get Started</Button>
    </Card>
  )
}
```

### Extend TypeScript Config

```json
// apps/web/tsconfig.json
{
  "extends": "@repo/config-typescript/nextjs.json",
  "include": ["src"]
}
```

### Use ESLint Config

```js
// apps/web/.eslintrc.js
module.exports = {
  extends: ["@repo/config-eslint/next"]
}
```

## Adding a New App

```bash
cd apps
bunx create-next-app@latest my-new-app

# Update package.json
# {
#   "name": "my-new-app",
#   "dependencies": {
#     "@repo/ui": "workspace:*"
#   }
# }

# Configure in turbo.json
# {
#   "pipeline": {
#     "dev": {
#       "dependsOn": ["^build"]
#     }
#   }
# }
```

## Adding a New Package

```bash
mkdir packages/my-package
cd packages/my-package

# Create package.json
cat > package.json <<EOF
{
  "name": "@repo/my-package",
  "version": "0.0.0",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "exports": {
    ".": "./src/index.ts"
  }
}
EOF

# Create index
mkdir src
echo "export const hello = () => 'Hello from package!'" > src/index.ts

# Use in apps
bun add @repo/my-package --filter=web
```

## Turborepo Features

### Build Caching

Turborepo caches build outputs. Second builds are instant!

```bash
bun build          # First build: ~30s
# Change nothing
bun build          # Second build: ~0.5s (cached!)
```

### Parallel Execution

Turborepo runs tasks in parallel when possible:

```bash
bun dev            # Starts all apps simultaneously
bun build          # Builds packages first, then apps
```

### Task Dependencies

Defined in `turbo.json`:

```json
{
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],  // Build deps first
      "outputs": [".next/**"]
    }
  }
}
```

## AI-Friendly Documentation

When created via `@nimbuslab/cli`, includes:

- **AGENTS.md** - Context for AI assistants
- **llms.txt** - LLM indexing standard
- **ARCHITECTURE.md** - Monorepo design decisions
- **EXAMPLES.md** - Code examples
- **.cursorrules** - Cursor AI config
- **.github/copilot-instructions.md** - Copilot context

## Deployment

### Vercel (Recommended)

Deploy each app separately:

1. Import repo in Vercel
2. Set **Root Directory** to `apps/web` (or `apps/docs`)
3. Vercel auto-detects Turborepo
4. Deploy!

Environment variables are scoped per app.

### Docker

Build specific app:

```dockerfile
FROM oven/bun:1 AS builder
WORKDIR /app
COPY . .
RUN bun install --frozen-lockfile
RUN bun run build --filter=web

FROM oven/bun:1-slim
WORKDIR /app
COPY --from=builder /app/apps/web/.next/standalone ./
COPY --from=builder /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder /app/apps/web/public ./apps/web/public
EXPOSE 3000
CMD ["bun", "apps/web/server.js"]
```

### Nx Cloud / Turborepo Remote Cache

Enable remote caching for teams:

```bash
bunx turbo login
bunx turbo link
```

Now builds are cached across machines!

## Common Workflows

### Add dependency to all apps

```bash
bun add react-query --filter='./apps/*'
```

### Run command in specific app

```bash
bun --filter=web dev
bun --filter=docs build
```

### Update all dependencies

```bash
bun update
```

### Clean everything

```bash
bun clean
rm -rf node_modules apps/*/node_modules packages/*/node_modules
bun install
```

## Examples

Monorepos built with this template:

- Coming soon!

Want to add yours? [Open a PR](https://github.com/nimbuslab/create-turborepo/pulls)

## FAQ

**Q: Why Turborepo over Nx or Lerna?**
A: Turborepo is faster, simpler, and has better caching. Perfect for Next.js projects.

**Q: Can I use npm/pnpm instead of Bun?**
A: Yes! Change workspaces config in package.json. Bun is recommended for speed.

**Q: How do I add more apps?**
A: Create new folder in `apps/`, add package.json, configure in turbo.json.

**Q: Can I share code between packages?**
A: Yes! Packages can depend on other packages using `workspace:*` protocol.

**Q: Is this production-ready?**
A: Absolutely! Used by nimbuslab for client projects and internal tools.

## Contributing

Contributions welcome!

1. Fork the repo
2. Create a feature branch
3. Make your changes
4. Submit a PR

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## Support

- 📖 [Documentation](https://github.com/nimbuslab/create-turborepo)
- 🐛 [Issues](https://github.com/nimbuslab/create-turborepo/issues)
- 💬 [Discussions](https://github.com/nimbuslab/create-turborepo/discussions)
- 🚀 [Turborepo Docs](https://turbo.build/repo/docs)

## License

MIT License - see [LICENSE](./LICENSE) for details.

---

**Created by nimbuslab** - Building digital products with design and technology.

Made with care in Brazil 🇧🇷
