# Construction Work Journal - Complete Setup Guide

## 📋 Overview

This guide will help you set up and run the Construction Work Journal application locally using Docker or manual installation.

## 🚀 Quick Start with Docker (Recommended)

### Prerequisites
- Docker and Docker Compose installed
- Git (for cloning the repository)

### Steps

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd construction-work-log
   ```

2. **Start all services with Docker Compose**:
   ```bash
   docker-compose up
   ```

3. **Wait for services to start** (takes 1-2 minutes):
   - PostgreSQL database: `localhost:5432`
   - Backend API: `localhost:3000`
   - Frontend: `localhost:5173`

4. **Access the application**:
   - Open your browser and go to: http://localhost:5173
   - The backend API will be available at: http://localhost:3000/api

5. **Initialize the database** (first time only):
   ```bash
   # In a new terminal, navigate to backend directory
   cd backend
   
   # Generate Prisma client
   npx prisma generate
   
   # Push database schema
   npx prisma db push
   
   # Seed the database with work types
   npx prisma db seed
   ```

## 🛠 Manual Installation

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env file with your database credentials
   ```

4. **Set up PostgreSQL database**:
   - Install PostgreSQL (version 14 or higher)
   - Create a database:
     ```sql
     CREATE DATABASE construction_work_journal;
     CREATE USER construction_user WITH PASSWORD 'your_password';
     GRANT ALL PRIVILEGES ON DATABASE construction_work_journal TO construction_user;
     ```

5. **Initialize database**:
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Push database schema
   npx prisma db push
   ```

6. **Start the backend server**:
   ```bash
   npm run dev
   ```
   The backend will run on http://localhost:3000

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Ensure VITE_API_URL points to your backend (default: http://localhost:3000/api)
   ```

4. **Start the frontend development server**:
   ```bash
   npm run dev
   ```
   The frontend will run on http://localhost:5173

## 📊 Database Management

### Using Prisma Studio (GUI for database)
```bash
cd backend
npx prisma studio
```
Access at: http://localhost:5555

### Database Migrations
```bash
cd backend

# Create a new migration
npx prisma migrate dev --name "migration_name"

# Apply migrations
npx prisma migrate deploy

# Reset database (development only)
npx prisma migrate reset
```

### Seed Data
The database comes pre-seeded with common construction work types:
- Кладка перегородок (Brickwork)
- Монтаж опалубки (Formwork installation)
- Бетонирование (Concreting)
- Армирование (Reinforcement)
- Штукатурные работы (Plastering)
- Малярные работы (Painting)
- Укладка плитки (Tiling)
- Монтаж электропроводки (Electrical wiring)
- Сантехнические работы (Plumbing)
- Монтаж окон (Window installation)

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Type Checking
```bash
# Backend
cd backend
npm run type-check

# Frontend
cd frontend
npm run type-check
```

## 🐳 Docker Commands

### Build and Start
```bash
# Build all services
docker-compose build

# Start all services
docker-compose up

# Start in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

### Stop and Cleanup
```bash
# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Remove all containers, networks, and volumes
docker-compose down --rmi all -v
```

### Database Operations
```bash
# Access PostgreSQL container
docker exec -it construction-work-journal-db psql -U postgres -d construction_work_journal

# Backup database
docker exec construction-work-journal-db pg_dump -U postgres construction_work_journal > backup.sql

# Restore database
docker exec -i construction-work-journal-db psql -U postgres -d construction_work_journal < backup.sql
```

## 🔧 Development Commands

### Backend Development
```bash
cd backend

# Development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Frontend Development
```bash
cd frontend

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Type checking
npm run type-check

# Run tests
npm test

# Run tests with UI
npm run test:ui
```

## 🌐 API Documentation

### Health Check
```
GET /api/health
```
Returns application health status.

### Work Entries
```
GET    /api/work-entries          # List all work entries with filtering
GET    /api/work-entries/:id      # Get specific work entry
POST   /api/work-entries          # Create new work entry
PUT    /api/work-entries/:id      # Update work entry
DELETE /api/work-entries/:id      # Delete work entry
```

#### Filter Parameters
- `startDate`: Filter entries from this date (ISO format)
- `endDate`: Filter entries until this date (ISO format)
- `workerName`: Filter by worker name (partial match)
- `workTypeId`: Filter by work type ID
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20, max: 100)
- `sortBy`: Sort field (workDate, createdAt, workerName)
- `sortOrder`: Sort direction (asc, desc)

### Work Types
```
GET /api/work-types          # List all work types
GET /api/work-types/:id      # Get specific work type
```

## 🎨 Frontend Features

### Key Components
1. **Work Journal Dashboard** - Main interface for managing work entries
2. **Filtering System** - Filter by date, worker, work type
3. **Pagination** - Navigate through large datasets
4. **Form Validation** - Client-side validation with helpful errors
5. **Real-time Updates** - Automatic refresh after changes
6. **Export Functionality** - Export data (coming soon)
7. **Statistics Dashboard** - Visual overview of work activities

### Design Features
- Bright, distinctive color scheme optimized for construction sites
- Responsive design for mobile and desktop
- Smooth animations and transitions
- Russian language support for dates
- Professional construction-themed icons
- Accessible UI components

## 🔒 Security Notes

1. **Environment Variables**: Never commit `.env` files to version control
2. **Database Credentials**: Use strong passwords in production
3. **CORS Configuration**: Configure allowed origins in production
4. **Input Validation**: All inputs are validated on both client and server
5. **Error Handling**: Comprehensive error handling throughout the application

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check if PostgreSQL is running
   - Verify DATABASE_URL in .env file
   - Ensure database user has proper permissions

2. **Frontend Can't Connect to Backend**
   - Check if backend is running on port 3000
   - Verify CORS_ORIGIN in backend .env
   - Check VITE_API_URL in frontend .env

3. **Prisma Client Not Generated**
   ```bash
   cd backend
   rm -rf node_modules/.prisma
   npx prisma generate
   ```

4. **Docker Containers Won't Start**
   ```bash
   # Check for port conflicts
   netstat -ano | findstr :3000
   netstat -ano | findstr :5173
   netstat -ano | findstr :5432
   
   # Rebuild containers
   docker-compose down
   docker-compose build --no-cache
   docker-compose up
   ```

### Logs Location
- Backend logs: `backend/logs/` (if enabled)
- Docker logs: `docker-compose logs -f`
- Application logs: Console output during development

## 📈 Production Deployment

### Environment Variables (Production)
Create `.env.production` files with:

**Backend (.env.production):**
```env
DATABASE_URL=postgresql://user:password@host:5432/database
PORT=3000
NODE_ENV=production
CORS_ORIGIN=https://your-domain.com
```

**Frontend (.env.production):**
```env
VITE_API_URL=https://api.your-domain.com/api
VITE_APP_NAME="Construction Work Journal"
VITE_APP_VERSION="1.0.0"
VITE_DEV_MODE=false
```

### Build for Production
```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

### Docker Production Build
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 📚 Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Docker Documentation](https://docs.docker.com)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section
2. Review API documentation
3. Check application logs
4. Open an issue in the repository

---

**Happy Building!** 🏗️👷‍♂️