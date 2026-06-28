# КазкиМалюшка — Deployment Guide

AI-powered personalized children's book SaaS platform deployable on Netlify.

## Prerequisites

- Node.js 18+
- npm
- Netlify account
- OpenAI API key (for story and image generation)
- DodoPay account (for payments; optional for dev — simulation mode available)

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and set:

| Variable | Description |
|----------|-------------|
| `JWT_SECRET` | Random secret string for JWT signing |
| `OPENAI_API_KEY` | OpenAI API key for GPT-4o-mini + DALL-E 3 |
| `DODOPAY_API_KEY` | DodoPay API key (leave empty for simulation) |
| `DODOPAY_WEBHOOK_SECRET` | Webhook HMAC secret from DodoPay dashboard |
| `DODOPAY_API_URL` | DodoPay API base URL |
| `APP_URL` | `http://localhost:8888` for local dev |
| `TOKEN_PRICE_USD` | Price per token (default: 7) |

### 3. Initialize database

```bash
npm run db:init
```

This creates `data/app.db` (SQLite) with all required tables.

### 4. Run development server

```bash
npm run netlify:dev
```

This starts:
- Vite frontend at `http://localhost:8888`
- Netlify Functions at `http://localhost:8888/api/*`

## Netlify Deployment

### 1. Push to Git

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click **Add new site** → **Import an existing project**
3. Connect your Git repository
4. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`

### 3. Set environment variables

In Netlify dashboard → **Site settings** → **Environment variables**, add all variables from `.env.example`.

Set `APP_URL` to your Netlify site URL (e.g. `https://your-site.netlify.app`).

### 4. Configure DodoPay webhook

In your DodoPay dashboard, set the webhook URL to:

```
https://your-site.netlify.app/api/payments-webhook
```

### 5. Deploy

Netlify auto-deploys on push. Or trigger manually from the dashboard.

## Architecture

```
┌─────────────────────────────────────────────┐
│                  Netlify CDN                 │
│  ┌─────────────┐    ┌─────────────────────┐ │
│  │  React SPA  │    │  Netlify Functions  │ │
│  │  (Vite/dist)│───▶│  (Node.js API)      │ │
│  └─────────────┘    └──────────┬──────────┘ │
└────────────────────────────────┼────────────┘
                                 │
                    ┌────────────┼────────────┐
                    │            │            │
               ┌────▼───┐  ┌────▼───┐  ┌────▼────┐
               │ SQLite │  │ OpenAI │  │ DodoPay │
               │  (DB)  │  │  API   │  │   API   │
               └────────┘  └────────┘  └─────────┘
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth-register` | Register new user |
| POST | `/api/auth-login` | Login |
| POST | `/api/auth-logout` | Logout |
| GET/PUT | `/api/auth-me` | Get/update current user |
| GET/POST | `/api/children` | List/create children |
| GET/PUT/DELETE | `/api/children-id?id=` | Child CRUD |
| GET/POST | `/api/books` | List/generate books |
| GET/DELETE | `/api/books-id?id=` | Get/delete book, PDF download |
| GET | `/api/books/:id/images/:file` | Book illustration |
| GET | `/api/uploads/:file` | Uploaded photos |
| GET/POST | `/api/payments` | Payment history / create checkout |
| POST | `/api/payments-webhook` | DodoPay webhook |
| GET | `/api/payments-simulate` | Dev payment simulation |

## Database Notes

SQLite database is stored at `data/app.db`. For Netlify serverless:

- The `included_files` config bundles the `data/` directory
- Writes persist within a function instance but may not survive cold starts
- For production persistence, consider [Netlify Blobs](https://docs.netlify.com/blobs/overview/) to store the SQLite file or migrate to a blob-backed JSON store

## Payment Flow

1. User clicks "Buy Tokens" → `POST /api/payments`
2. Backend creates DodoPay checkout session
3. User completes payment on DodoPay
4. DodoPay sends webhook → `POST /api/payments-webhook`
5. Backend verifies signature, adds tokens to user account

**Dev mode:** Without `DODOPAY_API_KEY`, payments redirect to `/api/payments-simulate` which auto-completes.

## Book Generation Flow

1. User selects child + language → `POST /api/books`
2. Backend deducts 1 token, calls OpenAI GPT-4o-mini for story JSON
3. DALL-E 3 generates 8 page illustrations + cover
4. Images saved to `data/books/{bookId}/`
5. Book status set to `completed`
6. User reads in web viewer or downloads PDF

## Supported Languages

- Ukrainian (default)
- English
- Russian
- Polish

## Security

- JWT authentication with HttpOnly cookies
- bcrypt password hashing (12 rounds)
- Input validation on all endpoints
- File upload type/size restrictions
- Rate limiting on book generation (5/hour default)
- DodoPay webhook signature verification
- API keys stored in environment variables only

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `better-sqlite3` build fails | Ensure Node 18+, run `npm rebuild better-sqlite3` |
| Book generation timeout | Netlify Functions have 10s (free) / 26s (pro) timeout. Consider background functions for production |
| Images not loading | Check `data/books/` directory exists and function has read access |
| Payment not crediting | Verify webhook URL and `DODOPAY_WEBHOOK_SECRET` |
