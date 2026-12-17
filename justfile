# List available recipes
default:
    @just --list

# Install dependencies
install:
    pnpm install

# Run formatting, linting, and type-checking
check:
    pnpm check

# Lint code with Oxlint
lint:
    pnpm lint

# Format code with Oxfmt
fmt:
    pnpm fmt

# Run unit tests
test:
    pnpm test

# Bundle src/index.ts into dist/
build:
    pnpm build

# Run the bot locally from TypeScript source
serve:
    pnpm dev
