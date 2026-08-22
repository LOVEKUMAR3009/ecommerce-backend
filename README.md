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
├── db/
├── errors/
├── logger/
├── mail/
├── middlewares/
├── queues/
├── repositories/
├── routes/
├── scripts/
├── services/
├── utils/
├── validators/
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
git clone https://github.com/LOVEKUMAR3009/ecommerce-backend

cd ecommerce-backend

npm install
```

---

# Environment Variables

Create a `.env` file.

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=abcd
DB_USER=abcd
DB_PASSWORD=abcd

FRONTEND_URL =http://localhost:5173
JWT_ACCESS_SECRET=secretkey
JWT_REFRESH_SECRET=secretkey
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d
REFRESH_TOKEN_MAX_AGE =604800000

PASSWORD_RESET_EXPIRES_IN_MINUTES=15

OTP_EXPIRY_MINUTES=5
OTP_LENGTH = 6

REDIS_HOST=localhost
REDIS_PORT=6379

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=abcd.com
SMTP_PASS=
SMTP_FROM=

LOG_LEVEL= info

SALT_ROUNDS = 10
NODE_ENV = development

```

---

# Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server using nodemon |
| `npm start` | Start production server |
| `npm run migrate` | Execute database migrations |
| `npm run create-admin` | create the admin  |

---

# Running the Application

Run database migrations.

```bash
npm run migrate
```
Create Admin .

```bash
npm run create-admin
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
| GET  | `/api/v1/auth/profile` | Get authenticated user profile |
| POST | `/api/v1/auth/logout` | Logout user |
| POST | `/api/v1/auth/forget-password` | Password Forget |
| POST | `/api/v1/auth/reset-password` | Password Reset |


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

- Orders
- Product Caching
- Payment Integration
- Swagger / OpenAPI Documentation
- Docker Support
- Nginx Reverse Proxy
- Prometheus & Grafana Monitoring

---