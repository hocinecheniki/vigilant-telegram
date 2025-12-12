# Fullstack Monorepo

A modern fullstack monorepo with React (TypeScript) frontend and Node.js/Express backend, built with pnpm workspaces and Turborepo.

## 🏗️ Project Structure

```
.
├── apps/
│   ├── api/                 # Backend API (Node.js + Express + Prisma)
│   └── web/                 # Frontend (React + Vite + Tailwind)
├── packages/
│   ├── tsconfig/            # Shared TypeScript configurations
│   └── ui/                  # Shared UI components
└── docker-compose.yml       # PostgreSQL database
```

## 🚀 Tech Stack

### Frontend (`apps/web`)
- **React 18** with TypeScript
- **Vite** for blazing fast dev experience
- **React Router** for navigation
- **React Query** for server state management
- **Zustand** for client state management
- **Tailwind CSS** for styling
- **Shared UI components** from `@repo/ui`

### Backend (`apps/api`)
- **Node.js** with Express
- **TypeScript** for type safety
- **Prisma ORM** with PostgreSQL
- **CORS** and **Helmet** for security
- **Morgan** for HTTP request logging
- **Zod** for schema validation

### Monorepo Tools
- **pnpm** workspaces for dependency management
- **Turborepo** for build orchestration
- **ESLint** and **Prettier** for code quality
- **GitHub Actions** for CI/CD

## 📋 Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- Docker and Docker Compose (for database)

## 🏁 Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd fullstack-monorepo
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Set up environment variables

```bash
# Copy example env files
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

### 4. Start the PostgreSQL database

```bash
docker-compose up -d
```

### 5. Set up the database

```bash
cd apps/api
pnpm prisma:migrate
pnpm prisma:generate
cd ../..
```

### 6. Start development servers

```bash
# Start all apps in development mode
pnpm dev
```

This will start:
- Frontend at http://localhost:5173
- Backend API at http://localhost:3001
- API Health check at http://localhost:3001/api/health

## 📜 Available Scripts

### Root Level

```bash
pnpm dev              # Start all apps in development mode
pnpm build            # Build all apps
pnpm start            # Start all apps in production mode
pnpm test             # Run tests in all apps
pnpm lint             # Lint all apps
pnpm format           # Format all files
pnpm format:check     # Check formatting
pnpm type-check       # Type check all apps
pnpm clean            # Clean all build artifacts
```

### API (`apps/api`)

```bash
pnpm dev                # Start API in development mode
pnpm build              # Build API
pnpm start              # Start API in production mode
pnpm prisma:generate    # Generate Prisma client
pnpm prisma:migrate     # Run database migrations
pnpm prisma:studio      # Open Prisma Studio
```

### Web (`apps/web`)

```bash
pnpm dev        # Start dev server
pnpm build      # Build for production
pnpm start      # Preview production build
```

## 🗃️ Database

The project uses PostgreSQL with Prisma ORM. The database runs in a Docker container.

### Database Management

```bash
# Start database
docker-compose up -d

# Stop database
docker-compose down

# View logs
docker-compose logs postgres

# Access PostgreSQL shell
docker exec -it fullstack_postgres psql -U postgres -d fullstack_db
```

### Prisma Commands

```bash
# Generate Prisma client
pnpm --filter @repo/api prisma:generate

# Create a migration
pnpm --filter @repo/api prisma:migrate

# Open Prisma Studio (GUI for database)
pnpm --filter @repo/api prisma:studio
```

## 🔧 Configuration

### TypeScript

Shared TypeScript configurations are in `packages/tsconfig`:
- `base.json` - Base configuration
- `node.json` - For Node.js apps
- `react.json` - For React apps

### ESLint & Prettier

Project-wide ESLint and Prettier configurations are at the root level.

## 🏗️ Adding New Packages

### Create a new shared package

```bash
mkdir -p packages/new-package/src
cd packages/new-package
pnpm init
```

Update `pnpm-workspace.yaml` if needed (already configured for `packages/*`).

### Use a workspace package

```bash
# In an app's package.json
{
  "dependencies": {
    "@repo/new-package": "workspace:*"
  }
}
```

## 🚢 Deployment

### Build for production

```bash
pnpm build
```

### Environment Variables

Make sure to set the following environment variables in production:

**API:**
- `DATABASE_URL` - PostgreSQL connection string
- `API_PORT` - Port for the API server
- `NODE_ENV=production`
- `CORS_ORIGIN` - Allowed CORS origin

**Web:**
- `VITE_API_URL` - Backend API URL

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Run tests in a specific app
pnpm --filter @repo/api test
pnpm --filter @repo/web test
```

## 📝 API Endpoints

### Health Check
- `GET /api/health` - Check API and database health

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user
  ```json
  {
    "email": "user@example.com",
    "name": "John Doe"
  }
  ```

## 🤝 Contributing

1. Create a new branch
2. Make your changes
3. Run `pnpm lint` and `pnpm type-check`
4. Commit your changes
5. Push and create a pull request

## 📄 License

MIT
