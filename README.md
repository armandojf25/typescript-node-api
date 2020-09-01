# TypeScript Node API

REST API built with Express, TypeScript, and TypeORM.

## Endpoints
- `POST /api/auth/register` — Register
- `POST /api/auth/login` — Login
- `GET /api/tasks` — List tasks (auth)
- `POST /api/tasks` — Create task (auth)
- `PUT /api/tasks/:id` — Update task (auth)
- `DELETE /api/tasks/:id` — Delete task (auth)

## Stack
- TypeScript 4.0
- Express 4.17
- TypeORM 0.2
- PostgreSQL
- JWT auth
- class-validator / class-transformer
- Jest for testing

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```
