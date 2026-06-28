# КазкиМалюшка (FairyTaleKids)

AI-powered SaaS platform for personalized children's books. Localized for Ukraine and CIS markets.

## Quick Start

```bash
npm install
cp .env.example .env
# Edit .env with your API keys
npm run db:init
npm run netlify:dev
```

Open http://localhost:8888

## Features

- Multi-language UI (Ukrainian, English, Russian, Polish)
- Parent and educator account types
- Child profiles with photo upload and personality traits
- Token-based economy ($7 per book)
- DodoPay payment integration
- AI story generation (OpenAI GPT-4o-mini)
- AI illustrations (DALL-E 3)
- Web book reader with page-turn animations
- PDF export
- JWT authentication

## Tech Stack

- **Frontend:** React, Vite, TailwindCSS, Zustand, Framer Motion
- **Backend:** Netlify Functions (Node.js)
- **Database:** SQLite (better-sqlite3)
- **AI:** OpenAI API
- **Payments:** DodoPay
- **PDF:** pdf-lib

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for full Netlify deployment instructions.

## License

Private — All rights reserved.
