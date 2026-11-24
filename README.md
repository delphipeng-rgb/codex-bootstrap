# recipe-web

A minimal Next.js MVP for turning pasted recipe text into a structured recipe, rating it, and optionally localizing it via AI. The `/core` folder is intentionally platform-agnostic so it can be reused in iOS/Android clients later.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to use the app.

## Tests

```bash
npm test
```

## Environment variables

Create a `.env.local` file with your API key:

```bash
OPENAI_API_KEY=your_key_here
```

See `.env.example` for a template.

## Product rules

- **Non-inventive parsing:** recipes are built only from pasted/extracted text. If fewer than 3 ingredients or 3 steps are found, the recipe is marked insufficient and cannot be saved.
- **AI localization:** translations are triggered only by explicit user action and cached per recipe per language. The translator must not add new ingredients/quantities/times/temps/steps; it only rephrases existing content.
- **Portability:** `/core` is a pure TypeScript rules engine with no browser or Next.js dependencies.
