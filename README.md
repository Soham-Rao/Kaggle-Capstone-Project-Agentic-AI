# NutriGlass Agent

NutriGlass Agent is an offline health meal planner built with Next.js. It uses a local nutrition knowledge base to generate meal plans, macro summaries, grocery lists, and meal swap suggestions without live web search.

## Requirements

- Node.js 18 or newer
- npm, pnpm, or another Node package manager

## Run Locally

From the project root:

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

If port `3000` is busy:

```bash
npm run dev -- -p 3107
```

Then open:

```txt
http://localhost:3107
```

## Production Build

From the project root:

```bash
npm install
npm run build
npm run start
```

Open:

```txt
http://localhost:3000
```

If port `3000` is busy:

```bash
npm run start -- -p 3107
```

## Notes

- Nutrition data is stored locally in the app.
- The planner is for educational meal planning only and is not medical or clinical nutrition advice.
- React Grab is available in development mode for selecting UI elements and sharing component context with coding agents.
