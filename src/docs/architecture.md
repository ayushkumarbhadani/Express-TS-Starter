# Architecture

This document describes the architecture, design principles, and request flow used by the application.

---

# Overview

The application follows a layered architecture:

```text
Client
  │
  ▼
Routes
  │
  ▼
Middleware
  │
  ▼
Controllers
  │
  ▼
Services
  │
  ▼
Repositories
  │
  ▼
MongoDB
```

Each layer has a single responsibility and should not bypass lower layers.

---

# Project Structure

```text
src
├── config
├── controllers
├── docs
├── errors
├── hof
├── middleware
├── models
├── repositories
├── routes
├── seeds
├── services
├── types
├── utils
└── validators
```

---

# Layer Responsibilities

## Routes

Responsible for:

* Defining API endpoints
* Applying middleware
* Mapping requests to controllers

Example:

```text
GET /api/v1/users
```

Routes should contain no business logic.

---

## Middleware

Responsible for cross-cutting concerns:

* Authentication
* Authorization
* Validation
* Logging
* Error handling
* Rate limiting

Examples:

```text
authenticate
authorize
validate
httpLogger
errorHandler
```

Middleware should not contain business logic.

---

## Controllers

Responsible for:

* Reading request data
* Calling services
* Mapping responses

Controllers act as the boundary between HTTP and application logic.

Example:

```text
Request
  ↓
Controller
  ↓
Service
```

Controllers should remain thin.

---

## Services

Responsible for:

* Business logic
* Application rules
* Coordination between repositories

Examples:

* User registration
* Login
* Password changes
* Session management

Services should not know about HTTP requests or responses.

---

## Repositories

Responsible for:

* Database access
* Query construction
* Persistence operations

Repositories encapsulate Mongoose operations and provide a clean interface to the service layer.

Examples:

```text
findById
findByEmail
create
updateById
deleteById
```

---

## Models

Responsible for:

* MongoDB schema definitions
* Collection structure
* Database constraints

Models should not contain business logic.

---

# Request Flow

Example:

```text
GET /api/v1/users
```

Execution flow:

```text
Route
  ↓
Authentication Middleware
  ↓
Authorization Middleware
  ↓
Validation Middleware
  ↓
Controller
  ↓
Service
  ↓
Repository
  ↓
MongoDB
```

Response:

```text
MongoDB
  ↓
Repository
  ↓
Service
  ↓
Controller
  ↓
respond()
  ↓
Client
```

---

# Validation Strategy

Validation is performed using Zod.

Incoming requests are validated before reaching controllers.

Example:

```text
Request
  ↓
validate()
  ↓
Controller
```

Benefits:

* Type-safe request handling
* Consistent validation
* Automatic Swagger integration

---

# Response Strategy

The application uses a centralized response wrapper.

Success responses follow:

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

Paginated responses follow:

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

The `respond()` higher-order function:

* Validates outgoing responses
* Enforces response consistency
* Reduces controller boilerplate

---

# Error Handling

Custom error classes extend a common base error.

Examples:

```text
BadRequestError
UnauthorizedError
ForbiddenError
NotFoundError
ConflictError
```

Errors are handled centrally by the global error middleware.

Benefits:

* Consistent error responses
* Cleaner service code
* Improved maintainability

---

# Authentication

Authentication uses:

```text
JWT Access Token
JWT Refresh Token
```

### Access Token

Used for API authorization.

Sent via:

```http
Authorization: Bearer <token>
```

### Refresh Token

Stored in an HttpOnly cookie.

Used to obtain new access tokens without requiring login.

---

# Authorization

Role-based authorization is enforced through middleware.

Current roles:

```text
USER
ADMIN
```

Example:

```text
authenticate
  ↓
authorize(UserRole.ADMIN)
```

---

# Pagination

List endpoints support:

```text
page
limit
search
sortBy
sortOrder
```

Pagination metadata is returned alongside the data payload.

---

# Logging

The application uses Pino.

Logs include:

* Request ID
* HTTP Method
* URL
* Status Code
* Response Time

Health and documentation endpoints are excluded from automatic request logging.

---

# Security

Security features include:

### Helmet

Adds secure HTTP headers.

### Rate Limiting

Protects against abuse and excessive requests.

### HttpOnly Cookies

Prevents client-side access to refresh tokens.

### Password Hashing

Passwords are hashed before storage.

---

# Docker Strategy

The project supports two modes:

### Development

Infrastructure services run inside Docker.

Application runs locally with hot reload.

```text
MongoDB -> Docker
API     -> Local
```

### Full Stack

All services run inside Docker.

```text
MongoDB -> Docker
API     -> Docker
```

Docker Compose profiles are used to support both workflows.

---

# Design Principles

## Thin Controllers

Controllers should only orchestrate requests and responses.

## Fat Services

Business logic belongs in services.

## Repository Abstraction

Database access should remain isolated from business logic.

## Centralized Validation

All request validation should occur before controllers execute.

## Consistent Responses

All responses should follow the same structure.

## Explicit Dependencies

Dependencies should be injected through layers rather than accessed globally.

---

# Future Improvements

Potential future additions:

* Redis caching
* Background jobs
* Email service
* File storage
* Audit logs
* API versioning
* Automated testing
* CI/CD pipelines
* Observability and metrics

These additions should follow the same layered architecture and separation of concerns.
