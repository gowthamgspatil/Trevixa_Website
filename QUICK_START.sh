#!/bin/bash

# 🚀 Quick Start Guide for Enterprise Startup Website

echo "
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║         ENTERPRISE STARTUP WEBSITE - QUICK START               ║
║                                                                ║
║         Complete Production-Ready Platform Initialized         ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}📋 SETUP CHECKLIST${NC}\n"

# Check Node.js
echo -n "Checking Node.js... "
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓${NC} $NODE_VERSION"
else
    echo -e "${YELLOW}✗${NC} Node.js not found. Please install Node.js 18+"
    exit 1
fi

# Check npm
echo -n "Checking npm... "
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓${NC} $NPM_VERSION"
else
    echo -e "${YELLOW}✗${NC} npm not found"
    exit 1
fi

# Check Docker
echo -n "Checking Docker... "
if command -v docker &> /dev/null; then
    echo -e "${GREEN}✓${NC} Docker installed"
else
    echo -e "${YELLOW}⚠${NC} Docker not found (optional, needed for containerized deployment)"
fi

# Check PostgreSQL
echo -n "Checking PostgreSQL... "
if command -v psql &> /dev/null; then
    echo -e "${GREEN}✓${NC} PostgreSQL installed"
else
    echo -e "${YELLOW}⚠${NC} PostgreSQL not found (install or use Docker)"
fi

echo ""
echo -e "${BLUE}📦 INSTALLATION STEPS${NC}\n"

echo "1. Installing dependencies..."
npm install
cd server && npm install && cd ..

echo -e "\n${GREEN}✓${NC} Dependencies installed"

echo ""
echo -e "${BLUE}⚙️ CONFIGURATION STEPS${NC}\n"

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "2. Creating .env.local from .env.example..."
    cp .env.example .env.local
    echo -e "${YELLOW}⚠${NC} Update .env.local with your settings"
else
    echo "2. .env.local already exists (skipped)"
fi

echo ""
echo -e "${BLUE}🗄️ DATABASE SETUP${NC}\n"

echo "Option A: Using Docker (Recommended)"
echo "  docker run --name postgres-trevixa \\"
echo "    -e POSTGRES_USER=postgres \\"
echo "    -e POSTGRES_PASSWORD=password \\"
echo "    -e POSTGRES_DB=trevixa \\"
echo "    -p 5432:5432 \\"
echo "    -d postgres:15"

echo ""
echo "Option B: Local PostgreSQL"
echo "  createdb -U postgres trevixa"
echo "  psql -U postgres -d trevixa < server/src/database/schema.sql"

echo ""
echo -e "${BLUE}🚀 RUNNING APPLICATION${NC}\n"

echo "Development Mode (Both Frontend & Backend):"
echo "  ${GREEN}npm run dev:all${NC}"

echo ""
echo "Separately:"
echo "  Terminal 1 - Frontend:"
echo "    ${GREEN}npm run dev${NC}"
echo ""
echo "  Terminal 2 - Backend:"
echo "    ${GREEN}npm run dev:server${NC}"

echo ""
echo -e "${BLUE}📂 KEY FILES & LOCATIONS${NC}\n"

echo "Frontend:"
echo "  - Pages: ${GREEN}src/pages/${NC}"
echo "  - Components: ${GREEN}src/components/${NC}"
echo "  - Styles: ${GREEN}src/styles/${NC}"

echo ""
echo "Backend:"
echo "  - Routes: ${GREEN}server/src/routes/${NC}"
echo "  - Models: ${GREEN}server/src/models/${NC}"
echo "  - Middleware: ${GREEN}server/src/middleware/${NC}"
echo "  - Database: ${GREEN}server/src/database/schema.sql${NC}"

echo ""
echo -e "${BLUE}📚 DOCUMENTATION${NC}\n"

echo "Read these files in order:"
echo "  1. ${GREEN}BUILD_SUMMARY.md${NC} - What's been built"
echo "  2. ${GREEN}DEPLOYMENT.md${NC} - Setup & development"
echo "  3. ${GREEN}API_REFERENCE.md${NC} - API documentation"
echo "  4. ${GREEN}PRODUCTION_GUIDE.md${NC} - Production deployment"

echo ""
echo -e "${BLUE}🧪 TESTING${NC}\n"

echo "Test API endpoints:"
echo "  curl -X GET http://localhost:5000/api/health"

echo ""
echo "Login example:"
echo "  curl -X POST http://localhost:5000/api/auth/login \\"
echo "    -H 'Content-Type: application/json' \\"
echo "    -d '{\"email\":\"test@example.com\",\"password\":\"password123\"}'"

echo ""
echo -e "${BLUE}🌐 ACCESS POINTS${NC}\n"

echo "Once running:"
echo "  Frontend:  ${GREEN}http://localhost:3000${NC}"
echo "  Backend:   ${GREEN}http://localhost:5000${NC}"
echo "  API Docs:  ${GREEN}http://localhost:5000/api/health${NC}"

echo ""
echo -e "${BLUE}⚡ QUICK COMMANDS${NC}\n"

echo "Development:"
echo "  ${GREEN}npm run dev:all${NC}        - Run both frontend & backend"
echo "  ${GREEN}npm run lint${NC}           - Check code style"
echo "  ${GREEN}npm run type-check${NC}     - Check TypeScript"

echo ""
echo "Production:"
echo "  ${GREEN}npm run build:all${NC}      - Build frontend & backend"
echo "  ${GREEN}npm run preview${NC}        - Preview production build"
echo "  ${GREEN}npm run server:start${NC}   - Start server in production"

echo ""
echo "Docker:"
echo "  ${GREEN}docker-compose up${NC}      - Start all services (dev)"
echo "  ${GREEN}docker-compose down${NC}    - Stop all services"

echo ""
echo -e "${BLUE}🔐 SECURITY CHECKLIST${NC}\n"

echo "Before going to production:"
echo "  [ ] Change JWT_SECRET in .env"
echo "  [ ] Change DB_PASSWORD in .env"
echo "  [ ] Enable HTTPS/SSL"
echo "  [ ] Configure CORS_ORIGINS"
echo "  [ ] Setup email service credentials"
echo "  [ ] Enable rate limiting"
echo "  [ ] Setup database backups"
echo "  [ ] Review security headers"

echo ""
echo -e "${BLUE}🆘 TROUBLESHOOTING${NC}\n"

echo "Port already in use?"
echo "  ${GREEN}lsof -i :3000${NC}   (check port 3000)"
echo "  ${GREEN}lsof -i :5000${NC}   (check port 5000)"

echo ""
echo "Database connection error?"
echo "  - Check PostgreSQL is running"
echo "  - Verify DB_HOST, DB_USER, DB_PASSWORD in .env"
echo "  - Run: ${GREEN}psql -h localhost -U postgres${NC}"

echo ""
echo "CORS error?"
echo "  - Update CORS_ORIGINS in .env"
echo "  - Restart backend"

echo ""
echo -e "${BLUE}📞 SUPPORT${NC}\n"

echo "Need help?"
echo "  1. Check ${GREEN}DEPLOYMENT.md${NC} for detailed setup"
echo "  2. Check ${GREEN}API_REFERENCE.md${NC} for API details"
echo "  3. Review ${GREEN}PRODUCTION_GUIDE.md${NC} for advanced setup"
echo "  4. Check git logs for recent changes"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${GREEN}✅ SETUP COMPLETE!${NC}\n"
echo "Ready to start? Run: ${GREEN}npm run dev:all${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
