# Construction Work Journal

A modern, professional construction work journal application for tracking daily work activities on construction sites.

## Tech Stack

### Backend
- **Node.js** with **Express.js** - Lightweight, fast, and widely adopted for API development
- **TypeScript** - Type safety and better developer experience
- **PostgreSQL** - Robust, ACID-compliant relational database
- **Prisma ORM** - Type-safe database client with excellent TypeScript support
- **Jest** - Testing framework for reliable backend code

### Frontend
- **React 18** with **TypeScript** - Modern UI library with type safety
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **React Query (TanStack Query)** - Server state management and data fetching
- **React Hook Form** - Performant form handling with validation
- **Zod** - Schema validation for both frontend and backend
- **Lucide React** - Beautiful, consistent icon library

### Infrastructure
- **Docker & Docker Compose** - Containerized development and deployment
- **PostgreSQL** - Database container

## Why This Stack?

1. **TypeScript throughout** - Ensures type safety from database to UI, reducing bugs
2. **Modern React patterns** - Using latest React features for optimal performance
3. **Prisma ORM** - Excellent TypeScript integration and type-safe database operations
4. **Tailwind CSS** - Enables rapid UI development with consistent design system
5. **Docker** - Consistent development environment and easy deployment

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development without Docker)

### Quick Start with Docker
```bash
docker-compose up
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- PostgreSQL: localhost:5432

### Manual Setup

#### Backend
```bash
cd backend
npm install
npm run db:push  # Setup database schema
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Project Structure

```
├── frontend/          # React + TypeScript frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── lib/         # Utilities and API client
│   │   └── types/       # TypeScript type definitions
│   └── ...
├── backend/           # Node.js + Express backend
│   ├── src/
│   │   ├── routes/     # API route handlers
│   │   ├── controllers/ # Business logic
│   │   ├── prisma/     # Database schema and client
│   │   └── middleware/ # Express middleware
│   └── ...
└── docker-compose.yml # Docker configuration
```

## Features

- 📋 **Work Log Management** - Create, read, update, and delete work entries
- 📅 **Date-based Filtering** - Filter and sort entries by date
- 👷 **Worker Tracking** - Record worker/foreman information
- 📊 **Volume Measurement** - Track work volumes with units
- 🎨 **Modern UI** - Clean, bright, and distinctive design
- ✅ **Form Validation** - Client and server-side validation
- 🔄 **Real-time Updates** - Optimistic updates and cache management

## API Documentation

API endpoints follow RESTful conventions:

- `GET /api/work-entries` - List work entries with filtering
- `POST /api/work-entries` - Create new work entry
- `PUT /api/work-entries/:id` - Update work entry
- `DELETE /api/work-entries/:id` - Delete work entry
- `GET /api/work-types` - Get predefined work types

## Development

### Database Migrations
```bash
cd backend
npm run db:push    # Apply schema changes
npm run db:studio  # Open Prisma Studio for data management
```

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## License

MIT