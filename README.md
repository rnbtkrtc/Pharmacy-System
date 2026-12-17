# Pharmacy System

A web application for managing pharmacy sales and stock. Built for the System Analysis course at YTU (2025–2026).

## Project overview

- **Client (`client/`)** — a React interface built with Vite. It contains the application pages, reusable interface components, styling, and API request modules.
- **Server (`server/`)** — an Express API. Its routes and controllers handle authentication and pharmacy features such as medicines, orders, campaigns, pharmacies, navigation data, and statistics.
- **Database (`server/prisma/`)** — a Prisma schema defines the data model, and migration files record database structure changes over time.

The client communicates with the server API. The server uses PostgreSQL for persistent data and JWT-based authentication.

## Setup

The server reads configuration from `server/.env`, including administrator login values, a JWT secret, and PostgreSQL connection URLs (`DATABASE_URL` and `DIRECT_URL`). A safe template is provided in `server/.env.example`; copy it to `.env` and fill in values for your environment. The client does not require environment variables.

Install dependencies in both `server/` and `client/`. From `server/`, run `npx prisma generate` to generate the Prisma client. The root launch scripts start the API and Vite development client: use `start.bat` on Windows or run `bash ./start.sh` from a Linux terminal.


## Built With

- React and Vite for the client
- Express and Node.js for the API server
- Prisma ORM with PostgreSQL
- JWT for authentication


<p align="center">
  <img src="https://cdn.simpleicons.org/react/61DAFB" alt="React" height="48" />&nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/vite/8B949E" alt="Vite" height="48" />&nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/express/FFFFFF" alt="Express" height="48" />&nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/nodedotjs/339933" alt="Node.js" height="48" />&nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/prisma/2D3748" alt="Prisma" height="48" />&nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/postgresql/4169E1" alt="PostgreSQL" height="48" />
</p>
