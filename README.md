# Universal Fullstack Boilerplate

A production-ready, enterprise-grade monorepo boilerplate featuring **Next.js 15**, **NestJS 11**, **PostgreSQL**, **Prisma 6**, and comprehensive tooling for building scalable fullstack applications.

![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![NestJS](https://img.shields.io/badge/NestJS-11-red)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-316192)

## 🚀 Features

### Frontend (apps/web)

- ⚡ **Next.js 15** with App Router
- 🎨 **Tailwind CSS v4** for styling
- 🔄 **Redux Toolkit** + RTK Query for state management
- 🎭 **Framer Motion** for animations
- 📝 **React Hook Form** + Zod for form validation
- 🔐 Protected routes with RBAC

### Backend (apps/api)

- 🏗️ **NestJS 11** with DDD architecture
- 🔑 **JWT Authentication** with refresh tokens
- 👥 **RBAC** (Role-Based Access Control)
- 📚 **Swagger/OpenAPI** documentation
- 🛡️ Security: Helmet, CORS, Rate Limiting
- 📊 **Winston** logging
- ❤️ Health checks (database, memory, disk)

### Shared Packages

- 📦 **@repo/validators** - Shared Zod schemas
- 🗄️ **@repo/database** - Prisma schema & client
- 🎯 **@repo/ui** - Shared UI components
- ⚙️ **@repo/typescript-config** - Shared TS configs
- 📏 **@repo/eslint-config** - Shared ESLint configs

### DevOps

- 🐳 **Docker Compose** for local development
- 🔄 **GitHub Actions** CI/CD pipeline
- 📊 **Turborepo** for monorepo management

## 📁 Project Structure

```
├── apps/
│   ├── web/                  # Next.js frontend
│   │   ├── app/
│   │   │   ├── (auth)/       # Auth pages (login, register)
│   │   │   ├── (dashboard)/  # Protected dashboard
│   │   │   └── ...
│   │   ├── components/
│   │   └── lib/store/        # Redux store
│   │
│   └── api/                  # NestJS backend
│       └── src/
│           ├── modules/
│           │   ├── auth/     # Authentication
│           │   ├── users/    # User management
│           │   └── health/   # Health checks
│           └── common/       # Guards, decorators, filters
│
├── packages/
│   ├── database/             # Prisma schema
│   ├── validators/           # Zod schemas
│   ├── ui/                   # UI components
│   └── ...
│
├── docker-compose.yml
└── turbo.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js >= 20
- Docker & Docker Compose
- npm (or pnpm/yarn)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd universal-fullstack-boilerplate
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

4. **Start Docker services (PostgreSQL + Redis)**

   ```bash
   npm run docker:up
   ```

5. **Push database schema**

   ```bash
   npm run db:push
   ```

6. **Seed the database (optional)**

   ```bash
   npm run db:seed
   ```

7. **Start development servers**
   ```bash
   npm run dev
   ```

### Access Points

| Service       | URL                              |
| ------------- | -------------------------------- |
| Frontend      | http://localhost:3000            |
| API           | http://localhost:4000/api        |
| Swagger Docs  | http://localhost:4000/api/docs   |
| Health Check  | http://localhost:4000/api/health |
| Prisma Studio | http://localhost:5555            |
| pgAdmin       | http://localhost:5050            |

## 📝 Available Scripts

| Script                | Description                        |
| --------------------- | ---------------------------------- |
| `npm run dev`         | Start all apps in development mode |
| `npm run dev:web`     | Start only the frontend            |
| `npm run dev:api`     | Start only the backend             |
| `npm run build`       | Build all apps                     |
| `npm run lint`        | Lint all packages                  |
| `npm run db:push`     | Push Prisma schema to database     |
| `npm run db:migrate`  | Run Prisma migrations              |
| `npm run db:seed`     | Seed the database                  |
| `npm run db:studio`   | Open Prisma Studio                 |
| `npm run docker:up`   | Start Docker services              |
| `npm run docker:down` | Stop Docker services               |

## 🔐 Default Users (after seeding)

| Email             | Password  | Role  |
| ----------------- | --------- | ----- |
| admin@example.com | Admin@123 | ADMIN |
| user@example.com  | User@123  | USER  |

## 🏗️ Architecture

### Authentication Flow

1. User registers/logs in → receives access + refresh tokens
2. Access token is used for API requests (15min expiry)
3. Refresh token is used to get new access token (7d expiry)
4. Protected routes check authentication via ProtectedRoute HOC

### RBAC Implementation

- Roles: `ADMIN`, `USER`, `GUEST`
- Backend: `@Roles()` decorator + `RolesGuard`
- Frontend: `<ProtectedRoute requiredRoles={['ADMIN']}>`

### Type Safety

- Shared Zod schemas in `@repo/validators`
- NestJS DTOs use class-validator (mirroring Zod)
- React Hook Form uses zodResolver for validation
- Prisma types exported from `@repo/database`

## 📚 API Documentation

Access Swagger documentation at `http://localhost:4000/api/docs`

### Key Endpoints

| Endpoint             | Method | Description            |
| -------------------- | ------ | ---------------------- |
| `/api/auth/register` | POST   | Register new user      |
| `/api/auth/login`    | POST   | Login user             |
| `/api/auth/refresh`  | POST   | Refresh access token   |
| `/api/auth/logout`   | POST   | Logout user            |
| `/api/auth/me`       | GET    | Get current user       |
| `/api/users`         | GET    | List users (Admin)     |
| `/api/users/:id`     | GET    | Get user by ID (Admin) |
| `/api/health`        | GET    | Health check           |

## 🐳 Docker

### Development

```bash
# Start services
npm run docker:up

# View logs
npm run docker:logs

# Stop services
npm run docker:down
```

### With pgAdmin (optional)

```bash
docker compose --profile tools up -d
```

## 🚀 Deployment

### Environment Variables

Ensure these are set in production:

```env
DATABASE_URL=postgresql://...
JWT_SECRET=<secure-random-string>
JWT_REFRESH_SECRET=<secure-random-string>
AUTH_SECRET=<secure-random-string>
CORS_ORIGIN=https://your-frontend-domain.com
NODE_ENV=production
```

## 📄 License

MIT License - feel free to use this boilerplate for your projects!

---

Built with ❤️ using Turborepo, Next.js, NestJS, and Prisma
