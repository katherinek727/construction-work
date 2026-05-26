# 🚀 Construction Work Journal - Quick Start

## One-Command Setup (Docker)

```bash
# 1. Clone and navigate to project
git clone <repository-url>
cd construction-work-log

# 2. Start everything with Docker
docker-compose up

# 3. Open in browser
# Frontend: http://localhost:5173
# Backend API: http://localhost:3000/api
```

## Manual Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
npx prisma generate
npx prisma db push
npm run dev
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## 📋 Features Ready to Use

### ✅ Complete CRUD Operations
- Create work entries with validation
- Read entries with filtering and pagination
- Update existing entries
- Delete entries with confirmation

### ✅ Advanced Filtering
- Filter by date range
- Filter by worker name
- Filter by work type
- Sort by multiple fields
- Pagination support

### ✅ Modern UI
- Bright, distinctive construction theme
- Responsive design
- Real-time updates
- Form validation
- Russian date formatting

### ✅ Database
- PostgreSQL with Prisma ORM
- Predefined work types
- Sample data seeding
- Type-safe queries

## 🎯 First Steps

1. **Open the application**: http://localhost:5173
2. **Add your first work entry**: Click "Add Work Entry"
3. **Filter entries**: Use the filter panel to find specific work
4. **View statistics**: Check the dashboard cards for insights

## 🐳 Docker Commands Cheat Sheet

```bash
# Start services
docker-compose up

# Start in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild containers
docker-compose build --no-cache
```

## 🔧 Development Commands

```bash
# Backend development
cd backend && npm run dev

# Frontend development
cd frontend && npm run dev

# Database management
cd backend && npx prisma studio

# Run tests
cd backend && npm test
cd frontend && npm test
```

## 🆘 Need Help?

1. **Check logs**: `docker-compose logs -f`
2. **Verify ports**: Ensure ports 3000, 5173, 5432 are free
3. **Check database**: `docker exec construction-work-journal-db pg_isready -U postgres`
4. **Review setup guide**: See SETUP_GUIDE.md for detailed instructions

## 🎉 Ready to Build!

Your Construction Work Journal is now ready. Start tracking construction work activities with this professional, modern application.

**Happy Building!** 🏗️👷‍♂️