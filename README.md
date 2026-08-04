# Ecommerce Backend

A production-oriented RESTful API for an e-commerce application built with **Node.js**, **Express.js**, **PostgreSQL**, **Redis**, and **BullMQ**.

The project follows a layered architecture (**Controller → Service → Repository**) and focuses on building scalable, maintainable, and production-ready backend systems using industry best practices.

---

# Features

### Authentication
- User Registration with Email OTP Verification
- JWT Authentication
- Protected Routes
- Secure Password Hashing using bcrypt

### Infrastructure
- PostgreSQL Database
- Custom SQL Migration System
- Redis Integration
- BullMQ Email Queue
- Nodemailer Email Service

### Security
- Helmet Security Headers
- CORS
- Redis-backed Rate Limiting
- Request Validation

### Logging & Error Handling
- Request Logging
- Application Logging
- Centralized Error Handling
- Environment-based Configuration

---

# Tech Stack

| Category | Technology |
|----------|------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | PostgreSQL |
| Cache / Queue | Redis, BullMQ |
| Authentication | JWT |
| Validation | Zod |
| Logging | Pino |
| Email | Nodemailer |
| Password Hashing | bcrypt |

---

# Project Structure

```text
src/
├── config/
├── controllers/
├── middlewares/
├── repositories/
├── services/
├── routes/
├── validators/
├── workers/
├── queues/
├── logger/
├── mail/
└── utils/

database/
└── migrations/

logs/
```

---

# Architecture

The application follows a layered architecture.

```text
                Client
                   │
                   ▼
              Express Server
                   │
        ┌──────────┴──────────┐
        ▼                     ▼
   Middlewares            Routes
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
                           PostgreSQL
```

### Background Job Processing

```text
Application
      │
      ▼
 BullMQ Queue
      │
      ▼
    Redis
      │
      ▼
 Email Worker
      │
      ▼
 SMTP Server
```

---

# Prerequisites

- Node.js
- PostgreSQL
- Redis

---

# Installation

```bash
git clone <repository-url>

cd ecommerce-backend

npm install
```

---

# Environment Variables

Create a `.env` file.

```env
PORT=3000

NODE_ENV=development

DB_HOST=
DB_PORT=
DB_NAME=
DB_USER=
DB_PASSWORD=

JWT_SECRET=
JWT_EXPIRY=

OTP_EXPIRY_MINUTES=
OTP_LENGTH=

REDIS_HOST=
REDIS_PORT=

SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM=

LOG_LEVEL=info
```

---

# Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server using nodemon |
| `npm start` | Start production server |
| `npm run migrate` | Execute database migrations |

---

# Running the Application

Run database migrations.

```bash
npm run migrate
```

Start the development server.

```bash
npm run dev
```

Start the production server.

```bash
npm start
```

---

# API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/register/verify-otp` | Verify registration OTP |
| POST | `/api/v1/auth/login` | Login user |
| GET | `/api/v1/auth/profile` | Get authenticated user profile |
| POST | `/api/v1/auth/logout` | Logout user |

---

# Authentication Flow

```text
Register
    │
    ▼
Generate OTP
    │
    ▼
Store Pending Registration
    │
    ▼
Push Email Job to BullMQ
    │
    ▼
Redis Queue
    │
    ▼
Email Worker
    │
    ▼
SMTP Server
    │
    ▼
User Receives OTP
    │
    ▼
Verify OTP
    │
    ▼
Create User
    │
    ▼
Login
    │
    ▼
JWT Access Token
```

---

# Redis Usage

Redis is currently used for:

- BullMQ Job Queue
- Rate Limiting

Future usage:

- Product Caching
- Session Storage

---

# Logging

- Request Logging
- Application Logging
- Error Logging
- Pretty Console Logs in Development
- File-based Logs in Production

---

# Security

- JWT Authentication
- Password Hashing (bcrypt)
- Helmet Security Headers
- CORS
- Redis-backed Rate Limiting
- Request Validation

---

# Future Enhancements

- Refresh Token Authentication
- Password Reset
- Product Module
- Category Module
- Shopping Cart
- Orders
- Inventory Management
- Product Caching
- Payment Integration
- Swagger / OpenAPI Documentation
- Docker Support
- Nginx Reverse Proxy
- Prometheus & Grafana Monitoring

---