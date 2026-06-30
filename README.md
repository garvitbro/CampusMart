# CampusMart — College Second-Hand Marketplace

A full-stack web application where college students can buy/sell items among themselves.

## Prerequisites

- Node.js >= 18
- MySQL 8.0+
- Cloudinary account (for image uploads)
- Gmail account (for SMTP notifications)

## Quick Start

### 1. Clone & configure

```bash
cp .env.example .env
# Edit .env with your credentials
```

### 2. Create MySQL database

```sql
CREATE DATABASE campusmart;
```

### 3. Start the backend

```bash
cd server
npm install
node server.js
```

### 4. Start the frontend

```bash
cd client
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies API calls to `http://localhost:5000`.

## Environment Variables

See `.env.example` for all required configuration.

## Tech Stack

| Layer      | Technology                  |
|------------|-----------------------------|
| Frontend   | React + Tailwind CSS (Vite) |
| Backend    | Node.js + Express           |
| Database   | MySQL + Sequelize ORM       |
| Auth       | JWT (httpOnly cookies)      |
| Images     | Cloudinary                  |
| Email      | Nodemailer + Gmail SMTP     |

## API Documentation

All API routes are prefixed with `/api`. See `server/routes/` for full endpoint definitions.

### Auth: `/api/auth`
### Users: `/api/users`
### Listings: `/api/listings`
### Images: `/api/listings/:id/images`
### Interests: `/api/interests`
### Dashboard: `/api/dashboard`
