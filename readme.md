# Windows Explorer Web App

A Windows Explorer-inspired web application built to solve large-scale file explorer management challenges.

This project focuses on:
- scalable explorer architecture
- folder and file management
- clean modular backend structure
- modern frontend architecture
- maintainable code organization

---

# Tech Stack

## Backend
- Bun
- Elysia
- PostgreSQL
- Drizzle ORM

## Frontend
- Vue 3
- TypeScript
- Vite

---

# Architecture

This project uses a:
- modular clean architecture approach

Each module is separated by responsibility, such as:
- controller
- service
- repository
- dto
- mapper

This structure helps:
- maintainability
- scalability
- testing
- feature isolation

---

# Project Structure

```txt
root/
├── we-backend/
└── we-frontend/
```

---

# Requirements

Before running the project, ensure you have:

- Bun >= 1.0.0
- PostgreSQL installed locally

---

# Create PostgreSQL Database

Ensure PostgreSQL service is already running.

Open PostgreSQL terminal:

```bash
psql -U postgres
```

Then create database:

```sql
CREATE DATABASE "windows-explorer";
```

Verify database:

```sql
\l
```

You should see:

```txt
windows-explorer
```

Exit terminal:

```sql
\q
```

---

# Environment Setup

Both backend and frontend require environment files.

---

## Backend Environment

Go to:

```txt
we-backend/
```

Copy:

```txt
.env.example
```

into:

```txt
.env
```

---

## Frontend Environment

Go to:

```txt
we-frontend/
```

Copy:

```txt
.env.example
```

into:

```txt
.env
```

---

# Install Dependencies

---

## Backend

Go to:

```txt
we-backend/
```

Run:

```bash
bun install
```

---

## Frontend

Go to:

```txt
we-frontend/
```

Run:

```bash
bun install
```

---

# Running Backend

Go to:

```txt
we-backend/
```

Run:

```bash
bun go:fresh && bun dev
```

This command will:
- run database migrations
- seed initial folders
- start backend development server

---

# Running Frontend

Go to:

```txt
we-frontend/
```

Run:

```bash
bun dev
```

---

# Notes

- This project is a web application version.
- This project is NOT containerized.
- Backend and frontend must be run separately.
- Ensure PostgreSQL is already running before starting backend.
- Ensure database `windows-explorer` already exists before running migrations.

---

# Bun Version

Recommended:

```txt
>= 1.0.0
```

Verify installed version:

```bash
bun --version
```