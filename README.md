# RBAC System — Bun.js + TypeScript

Role-Based Access Control implementation using Bun.js, TypeScript, EJS, TailwindCSS, and MySQL2.

## Setup
1. Clone the repo
2. Copy `.env.example` to `.env` and fill in your DB credentials
3. Run SQL schema from `database.sql`
4. `bun install`
5. `bun run src/index.ts`

## Default Login
- Username: `admin` | Password: `admin123`

## Roles
| Role | Permissions |
|------|------------|
| Admin | All |
| Editor | user:view, user:create |
| Viewer | user:view |