# Kooz Bot

A Discord bot for looking up World of Warcraft character profiles via the [Raider.io](https://raider.io) API.

## Bot Commands

Replace spaces in realm names with hyphens or underscores (for example, `shattered-hand` or `shattered_hand`). Region defaults to `us` (`us`, `eu`, `tw`, `kr`, `cn`).

| Command                              | Description                          |
| ------------------------------------ | ------------------------------------ |
| `#info <character> <realm> [region]` | Basic character info from Raider.io. |
| `#help`                              | Lists available commands.            |

### Screenshots

![info command](media/info_screen.png)

## Local Development

### Prerequisites

- **Node.js** `>= 24.11.0` (see `.node-version`)
- **pnpm** `10.x` (managed via `packageManager` / Corepack) or the `vp` ([Vite+](https://vite.plus)) CLI

### Setup

1. Clone the repository:

   ```sh
   git clone https://github.com/onnenon/Kooz_Bot.git
   cd Kooz_Bot
   ```

2. Install dependencies:

   ```sh
   pnpm install
   ```

3. Create a `.env` file from `.env.example` and set `BOT_TOKEN`:

   ```sh
   cp .env.example .env
   ```

4. In the [Discord Developer Portal](https://discord.com/developers/applications), enable the **Message Content Intent** under **Bot → Privileged Gateway Intents** (required for `#` prefix commands), then invite the bot to your server using:

   ```text
   https://discord.com/oauth2/authorize?client_id=<your_client_id>&scope=bot&permissions=2048
   ```

### Scripts

Common workflows are also wrapped in [`justfile`](justfile) via [just](https://just.systems) (`just` lists recipes: `install`, `check`, `lint`, `fmt`, `test`, `build`, `serve`).

| Command      | Description                                                            |
| ------------ | ---------------------------------------------------------------------- |
| `pnpm dev`   | Run the bot directly from TypeScript source (loads `.env` if present). |
| `pnpm build` | Bundle `src/index.ts` into `dist/` via `vp pack`.                      |
| `pnpm start` | Run the compiled bundle (`dist/index.mjs`) with Node.                  |
| `pnpm check` | Run formatting, linting, and type-checking (`vp check`).               |
| `pnpm fmt`   | Format code with Oxfmt (`vp fmt`).                                     |
| `pnpm lint`  | Lint code with Oxlint (`vp lint`).                                     |
| `pnpm test`  | Run unit tests (`vp test run`).                                        |
