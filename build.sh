#!/bin/bash

# Trevixa Build & Deploy Script
# This script builds both frontend and backend for production

set -e

echo "================================"
echo "🚀 Trevixa Build & Deploy Script"
echo "================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
FRONTEND_DIR="$(pwd)"
BACKEND_DIR="$(pwd)/server"
BUILD_DIR="$(pwd)/dist"
BACKEND_BUILD_DIR="$(pwd)/server/dist"

# Functions
log_info() {
    echo -e "${GREEN}✓${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}⚠${NC} $1"
}

log_error() {
    echo -e "${RED}✗${NC} $1"
}

# Check Node.js version
echo "Checking prerequisites..."
if ! command -v node &> /dev/null; then
    log_error "Node.js is not installed"
    exit 1
fi
log_info "Node.js $(node --version) found"

# Check environment files
if [ ! -f "$FRONTEND_DIR/.env" ]; then
    log_warn "Frontend .env file not found, using .env.example"
    if [ -f "$FRONTEND_DIR/.env.example" ]; then
        cp "$FRONTEND_DIR/.env.example" "$FRONTEND_DIR/.env"
    fi
fi

if [ ! -f "$BACKEND_DIR/.env" ]; then
    log_warn "Backend .env file not found, using .env.example"
    if [ -f "$BACKEND_DIR/.env.example" ]; then
        cp "$BACKEND_DIR/.env.example" "$BACKEND_DIR/.env"
    fi
fi

# Install dependencies
echo ""
echo "Installing dependencies..."

if [ ! -d "$FRONTEND_DIR/node_modules" ]; then
    log_info "Installing frontend dependencies..."
    cd "$FRONTEND_DIR"
    npm install
else
    log_warn "Frontend node_modules already exists, skipping install"
fi

if [ ! -d "$BACKEND_DIR/node_modules" ]; then
    log_info "Installing backend dependencies..."
    cd "$BACKEND_DIR"
    npm install
else
    log_warn "Backend node_modules already exists, skipping install"
fi

# Lint
echo ""
echo "Running linting..."
cd "$FRONTEND_DIR"
log_info "Linting frontend code..."
npm run lint || log_warn "Frontend linting completed with warnings"

cd "$BACKEND_DIR"
log_info "Linting backend code..."
npm run lint || log_warn "Backend linting completed with warnings"

# Build
echo ""
echo "Building application..."

cd "$FRONTEND_DIR"
log_info "Building frontend..."
npm run build

if [ ! -d "$BUILD_DIR" ]; then
    log_error "Frontend build failed - dist directory not created"
    exit 1
fi
log_info "Frontend build completed"

cd "$BACKEND_DIR"
log_info "Building backend..."
npm run build

if [ ! -d "$BACKEND_BUILD_DIR" ]; then
    log_error "Backend build failed - dist directory not created"
    exit 1
fi
log_info "Backend build completed"

# Summary
echo ""
echo "================================"
echo "🎉 Build completed successfully!"
echo "================================"
echo ""
echo "Build artifacts:"
echo "  Frontend: $BUILD_DIR"
echo "  Backend: $BACKEND_BUILD_DIR"
echo ""
echo "Next steps:"
echo "  1. Review the build artifacts"
echo "  2. Run tests: npm test && cd server && npm test"
echo "  3. Deploy to production"
echo ""

exit 0
