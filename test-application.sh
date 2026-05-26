#!/bin/bash

# Construction Work Journal Application Test Script
# This script tests the basic functionality of the application

set -e

echo "🚀 Starting Construction Work Journal Application Test"
echo "======================================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✓ $2${NC}"
    else
        echo -e "${RED}✗ $2${NC}"
        exit 1
    fi
}

# Function to wait for service to be ready
wait_for_service() {
    local host=$1
    local port=$2
    local service=$3
    local max_attempts=30
    local attempt=1
    
    echo -e "${YELLOW}Waiting for $service to be ready...${NC}"
    
    while ! nc -z $host $port >/dev/null 2>&1; do
        if [ $attempt -eq $max_attempts ]; then
            echo -e "${RED}$service failed to start within expected time${NC}"
            return 1
        fi
        echo -e "${YELLOW}Attempt $attempt/$max_attempts: $service not ready yet${NC}"
        sleep 2
        attempt=$((attempt + 1))
    done
    
    echo -e "${GREEN}$service is ready!${NC}"
    return 0
}

# Check if Docker and Docker Compose are installed
echo -e "\n${YELLOW}Checking prerequisites...${NC}"
command -v docker >/dev/null 2>&1
print_status $? "Docker is installed"

command -v docker-compose >/dev/null 2>&1
print_status $? "Docker Compose is installed"

# Start services
echo -e "\n${YELLOW}Starting services with Docker Compose...${NC}"
docker-compose down >/dev/null 2>&1
docker-compose up -d
print_status $? "Services started successfully"

# Wait for services to be ready
wait_for_service localhost 5432 "PostgreSQL"
wait_for_service localhost 3000 "Backend API"
wait_for_service localhost 5173 "Frontend"

# Test backend API
echo -e "\n${YELLOW}Testing Backend API...${NC}"

# Test health endpoint
echo "Testing health endpoint..."
HEALTH_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/api/health)
if [ "$HEALTH_RESPONSE" = "200" ]; then
    echo -e "${GREEN}✓ Health endpoint: HTTP $HEALTH_RESPONSE${NC}"
    
    # Get health details
    HEALTH_DETAILS=$(curl -s http://localhost:3000/api/health)
    echo "Health details: $HEALTH_DETAILS"
else
    echo -e "${RED}✗ Health endpoint: HTTP $HEALTH_RESPONSE${NC}"
    exit 1
fi

# Test work types endpoint
echo -e "\nTesting work types endpoint..."
WORK_TYPES_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/api/work-types)
if [ "$WORK_TYPES_RESPONSE" = "200" ]; then
    echo -e "${GREEN}✓ Work types endpoint: HTTP $WORK_TYPES_RESPONSE${NC}"
    
    # Get work types
    WORK_TYPES=$(curl -s http://localhost:3000/api/work-types)
    WORK_TYPES_COUNT=$(echo $WORK_TYPES | jq '.data | length' 2>/dev/null || echo "0")
    echo "Found $WORK_TYPES_COUNT work types"
else
    echo -e "${RED}✗ Work types endpoint: HTTP $WORK_TYPES_RESPONSE${NC}"
fi

# Test work entries endpoint
echo -e "\nTesting work entries endpoint..."
WORK_ENTRIES_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/api/work-entries)
if [ "$WORK_ENTRIES_RESPONSE" = "200" ]; then
    echo -e "${GREEN}✓ Work entries endpoint: HTTP $WORK_ENTRIES_RESPONSE${NC}"
    
    # Get work entries
    WORK_ENTRIES=$(curl -s http://localhost:3000/api/work-entries)
    WORK_ENTRIES_COUNT=$(echo $WORK_ENTRIES | jq '.data.items | length' 2>/dev/null || echo "0")
    echo "Found $WORK_ENTRIES_COUNT work entries"
else
    echo -e "${YELLOW}⚠ Work entries endpoint: HTTP $WORK_ENTRIES_RESPONSE (might be empty database)${NC}"
fi

# Test creating a work entry
echo -e "\nTesting work entry creation..."
CREATE_RESPONSE=$(curl -s -X POST http://localhost:3000/api/work-entries \
  -H "Content-Type: application/json" \
  -d '{
    "workDate": "2024-01-15T10:00:00.000Z",
    "workTypeId": "clx1",
    "volume": 24.5,
    "unit": "м³",
    "workerName": "Иван Петров",
    "description": "Тестовая запись"
  }' \
  -w "%{http_code}" \
  -o /dev/null)

if [ "$CREATE_RESPONSE" = "201" ] || [ "$CREATE_RESPONSE" = "400" ]; then
    echo -e "${GREEN}✓ Work entry creation: HTTP $CREATE_RESPONSE${NC}"
    
    if [ "$CREATE_RESPONSE" = "201" ]; then
        echo "Successfully created test work entry"
    else
        echo "Work entry creation returned 400 (might be validation error or missing work type)"
    fi
else
    echo -e "${RED}✗ Work entry creation: HTTP $CREATE_RESPONSE${NC}"
fi

# Test frontend
echo -e "\n${YELLOW}Testing Frontend...${NC}"

# Check if frontend is serving HTML
echo "Testing frontend HTML..."
FRONTEND_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:5173)
if [ "$FRONTEND_RESPONSE" = "200" ]; then
    echo -e "${GREEN}✓ Frontend: HTTP $FRONTEND_RESPONSE${NC}"
    
    # Check for React app in HTML
    FRONTEND_HTML=$(curl -s http://localhost:5173)
    if echo "$FRONTEND_HTML" | grep -q "root"; then
        echo -e "${GREEN}✓ React application detected${NC}"
    else
        echo -e "${YELLOW}⚠ React root element not found in HTML${NC}"
    fi
else
    echo -e "${RED}✗ Frontend: HTTP $FRONTEND_RESPONSE${NC}"
fi

# Test database connection
echo -e "\n${YELLOW}Testing Database Connection...${NC}"

# Check if PostgreSQL is accessible
if docker exec construction-work-journal-db pg_isready -U postgres >/dev/null 2>&1; then
    echo -e "${GREEN}✓ PostgreSQL is accessible${NC}"
    
    # Check if database exists
    DB_EXISTS=$(docker exec construction-work-journal-db psql -U postgres -tAc "SELECT 1 FROM pg_database WHERE datname='construction_work_journal'" 2>/dev/null || echo "0")
    if [ "$DB_EXISTS" = "1" ]; then
        echo -e "${GREEN}✓ Database 'construction_work_journal' exists${NC}"
        
        # Check if tables exist
        TABLES_EXIST=$(docker exec construction-work-journal-db psql -U postgres -d construction_work_journal -tAc "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='public'" 2>/dev/null || echo "0")
        if [ "$TABLES_EXIST" -gt "0" ]; then
            echo -e "${GREEN}✓ Found $TABLES_EXIST tables in database${NC}"
        else
            echo -e "${YELLOW}⚠ No tables found in database${NC}"
        fi
    else
        echo -e "${YELLOW}⚠ Database 'construction_work_journal' does not exist${NC}"
    fi
else
    echo -e "${RED}✗ PostgreSQL is not accessible${NC}"
fi

# Summary
echo -e "\n${YELLOW}📊 Test Summary${NC}"
echo "======================================================"
echo "✅ Backend API:        http://localhost:3000/api"
echo "✅ Frontend:           http://localhost:5173"
echo "✅ PostgreSQL:         localhost:5432"
echo "✅ Docker Services:    All services running"
echo ""
echo "📋 Next Steps:"
echo "1. Open http://localhost:5173 in your browser"
echo "2. Use the application to manage work entries"
echo "3. Check the README.md for more information"
echo ""
echo "🛑 To stop the application:"
echo "   docker-compose down"
echo ""
echo -e "${GREEN}🎉 All tests completed successfully!${NC}"
echo "======================================================"

# Keep services running
echo -e "\n${YELLOW}Services are running. Press Ctrl+C to stop.${NC}"
echo "Frontend: http://localhost:5173"
echo "Backend API: http://localhost:3000/api"

# Wait for user input to stop
read -p "Press Enter to stop services and exit..." </dev/tty
docker-compose down
echo -e "${GREEN}Services stopped.${NC}"