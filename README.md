# Onyx AI

> AI-powered study companion platform that generates rich Study Packs from your course materials.

## Quick Start

```bash
# Install dependencies
npm install

# Setup database
npm run db:migrate
npm run db:seed

# Start development servers
npm run dev
```

## Project Structure

```
onyx-ai/
├── frontend/     # Next.js 14 web app
├── backend/      # NestJS API server
├── database/     # Prisma schema & migrations
├── shared/       # Shared types & utilities
├── data/         # AI prompts & config
├── infra/        # Docker & CI/CD
└── docs/         # Documentation
```

## Development

- **Frontend**: <http://localhost:3000>
- **Backend API**: <http://localhost:4000>
- **Prisma Studio**: `npm run db:studio`

## Tech Stack

- **Frontend**: Next.js 14, React 18, TailwindCSS
- **Backend**: NestJS, Prisma, PostgreSQL
- **AI**: OpenAI GPT-4 / Claude
- **Auth**: NextAuth.js with OAuth providers
- **Payments**: Stripe

## License

MIT
