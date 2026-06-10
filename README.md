# Express TS Starter

A production-ready Node.js + Express + TypeScript backend boilerplate with authentication, authorization, validation, Swagger documentation, Docker support, logging, rate limiting, and MongoDB.

## Features

* TypeScript
* Express.js
* MongoDB + Mongoose
* JWT Authentication
* Refresh Token Authentication
* Role-Based Authorization
* Zod Validation
* OpenAPI / Swagger Documentation
* Pagination, Search, Sorting & Filtering
* Repository Pattern
* Centralized Error Handling
* Structured Logging (Pino)
* Rate Limiting
* Security Headers (Helmet)
* Compression
* Docker & Docker Compose
* Admin Seed Script
* Environment Validation
* Husky Git Hooks

---

## Requirements

* Node.js 24+
* Docker
* Docker Compose

You can use this starter template without docker if individual services are installed locally.

---

## Getting Started

### Clone the Repository

```bash
git clone git@github.com:ayushkumarbhadani/Express-TS-Starter.git
cd backend
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file from the provided example:

```bash
cp .env.example .env
```

Update the values as needed.

---

## Development

Start development infrastructure:

```bash
npm run docker:dev
```

Start the API:

```bash
npm run dev
```

API:

```text
http://localhost:3000
```

Swagger Documentation:

```text
http://localhost:3000/docs
```

Health Check:

```text
http://localhost:3000/health
```

---

## Docker

### Development Infrastructure

Starts the services required for local development.

```bash
npm run docker:dev
```

### Full Stack

Starts the complete application stack.

```bash
npm run docker:start
```

### Rebuild Containers

```bash
npm run docker:rebuild
```

### Stop Containers

```bash
npm run docker:down
```

---

## Seed Admin User

Seed the default admin user.

Local:

```bash
npm run seed
```

Docker:

```bash
npm run docker:seed
```

The seed script is idempotent and will not create duplicate admin users.

---

## Authentication Flow

### Login

```http
POST /api/v1/auth/login
```

Returns an access token and stores the refresh token in an HttpOnly cookie.

### Refresh Access Token

```http
POST /api/v1/auth/refresh-token
```

Uses the refresh token cookie to issue a new access token.

### Logout

```http
POST /api/v1/auth/me/logout
```

Removes the current session.

### Logout All Devices

```http
POST /api/v1/auth/me/logout-all
```

Removes all active sessions.

---

## User Roles

Available roles:

```text
USER
ADMIN
```

Protected routes use role-based authorization.

---

## Pagination

List endpoints support:

```text
page
limit
search
sortBy
sortOrder
```

Example:

```http
GET /api/v1/users?page=1&limit=20&sortBy=createdAt&sortOrder=desc
```

Response:

```json
{
  "success": true,
  "message": "Success",
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

---

## Documentation

### API Documentation

Swagger UI:

```text
http://localhost:3000/docs
```

### Architecture

 - See the [Architecture Documentation](./src/docs/architecture.md).

---

## Available Scripts

| Script                   | Description                      |
| ------------------------ | -------------------------------- |
| `npm run dev`            | Start development server         |
| `npm run build`          | Build TypeScript                 |
| `npm run start`          | Run production build             |
| `npm run seed`           | Seed admin user                  |
| `npm run lint`           | Run ESLint                       |
| `npm run lint:fix`       | Fix ESLint issues                |
| `npm run format`         | Run Prettier                     |
| `npm run format:check`   | Check formatting                 |
| `npm run clean`          | Remove build                     |
| `npm run typecheck`      | Check Typescript errors          |
| `npm run docker:dev`     | Start development infrastructure |
| `npm run docker:start`   | Start full Docker stack          |
| `npm run docker:rebuild` | Rebuild Docker containers        |
| `npm run docker:down`    | Stop Docker containers           |
| `npm run docker:seed`    | Run seed inside Docker           |

---

## License

MIT
