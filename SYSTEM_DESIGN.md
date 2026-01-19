# 🏗️ Trevixa - System Design Document

## Table of Contents
1. [System Overview](#system-overview)
2. [Architecture Overview](#architecture-overview)
3. [Technology Stack](#technology-stack)
4. [System Components](#system-components)
5. [Data Flow](#data-flow)
6. [Database Design](#database-design)
7. [API Design](#api-design)
8. [Security Architecture](#security-architecture)
9. [Deployment Architecture](#deployment-architecture)
10. [Scalability & Performance](#scalability--performance)

---

## 1. System Overview

### 1.1 Purpose
Trevixa is a full-stack SaaS platform that provides an AI-powered Digital Twin for personal productivity management, intelligent goal tracking, task automation, and life analytics.

### 1.2 Key Objectives
- **Personalization**: AI learns user patterns and preferences
- **Productivity**: Intelligent scheduling and task management
- **Analytics**: Comprehensive insights into productivity patterns
- **Scalability**: Support for enterprise-level deployments
- **Security**: Enterprise-grade authentication and data protection

### 1.3 Target Users
- Individual professionals seeking productivity enhancement
- Small to medium businesses
- Enterprise teams requiring collaborative productivity tools

---

## 2. Architecture Overview

### 2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           React 18 + TypeScript SPA                  │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐    │   │
│  │  │  Pages     │  │ Components │  │  Contexts  │    │   │
│  │  └────────────┘  └────────────┘  └────────────┘    │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐    │   │
│  │  │   Hooks    │  │    API     │  │   Utils    │    │   │
│  │  └────────────┘  └────────────┘  └────────────┘    │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↕ HTTPS/REST
┌─────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │       Node.js + Express + TypeScript Backend        │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐    │   │
│  │  │   Routes   │  │ Middleware │  │   Models   │    │   │
│  │  └────────────┘  └────────────┘  └────────────┘    │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐    │   │
│  │  │   Utils    │  │   Config   │  │    Auth    │    │   │
│  │  └────────────┘  └────────────┘  └────────────┘    │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↕ SQL/NoSQL
┌─────────────────────────────────────────────────────────────┐
│                       DATA LAYER                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  PostgreSQL  │  │   MongoDB    │  │   Redis      │      │
│  │  (Relational)│  │    (NoSQL)   │  │   (Cache)    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │    Stripe    │  │    Google    │  │  Nodemailer  │      │
│  │   Payments   │  │     OAuth    │  │    Email     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Architecture Pattern
**Layered Architecture** with clear separation of concerns:
- **Presentation Layer**: React components and UI
- **Application Layer**: Business logic and API routes
- **Data Access Layer**: Database models and queries
- **External Integration Layer**: Third-party services

---

## 3. Technology Stack

### 3.1 Frontend Stack
```yaml
Core Framework:
  - React: 18.x (Modern UI library)
  - TypeScript: 5.x (Type-safe development)
  - Vite: 6.x (Build tool - fast HMR)

Routing & State:
  - React Router: 7.x (Client-side routing)
  - React Query: 5.x (Server state management)
  - Context API: (Global state)

UI Framework:
  - Tailwind CSS: 3.x (Utility-first styling)
  - Shadcn/ui: (Accessible component library)
  - Radix UI: (Headless UI primitives)
  - Framer Motion: 11.x (Animation library)
  - Lucide React: 0.x (Icon library)

Forms & Validation:
  - React Hook Form: 7.x (Form state management)
  - Zod: 3.x (Schema validation)

Data Visualization:
  - Recharts: 2.x (Charts and graphs)

Authentication:
  - @react-oauth/google: 0.x (Google OAuth)
```

### 3.2 Backend Stack
```yaml
Runtime & Framework:
  - Node.js: 18+ (JavaScript runtime)
  - Express.js: 4.x (Web framework)
  - TypeScript: 5.x (Type safety)

Database:
  - PostgreSQL: 15+ (Primary relational DB)
  - MongoDB: 6+ (NoSQL for flexible data)
  - Mongoose: 8.x (MongoDB ODM)

Authentication & Security:
  - JWT: 9.x (Token-based auth)
  - bcryptjs: 2.x (Password hashing)
  - Helmet: 7.x (Security headers)
  - express-rate-limit: 7.x (Rate limiting)

Email & Payments:
  - Nodemailer: 6.x (Email service)
  - Stripe: 14.x (Payment processing)

Development:
  - tsx: 4.x (TypeScript execution)
  - dotenv: 16.x (Environment variables)
```

---

## 4. System Components

### 4.1 Frontend Components

#### 4.1.1 Core Components
```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Top navigation
│   │   ├── Footer.tsx           # Site footer
│   │   └── Layout.tsx           # Page wrapper
│   ├── ui/                      # Reusable UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── dialog.tsx
│   │   └── [40+ components]
│   ├── ProtectedRoute.tsx       # Route guard
│   ├── ThemeToggle.tsx          # Dark mode toggle
│   └── ErrorBoundary.tsx        # Error handling
```

#### 4.1.2 Context Providers
```typescript
// Global State Management
AuthContext      // User authentication state
ThemeContext     // Theme (light/dark) state
```

#### 4.1.3 Pages
```
src/pages/
├── HomePage.tsx              # Landing page
├── ProductPageProf.tsx       # Product showcase
├── PricingPageProf.tsx       # Pricing plans
├── DashboardPageProf.tsx     # User dashboard
├── LoginPageProf.tsx         # Login page
├── SignupPageProf.tsx        # Registration
└── [15+ pages]
```

### 4.2 Backend Components

#### 4.2.1 API Routes
```typescript
/api/auth/*          // Authentication endpoints
/api/products/*      // Product management
/api/blog/*          // Blog/content management
/api/contact/*       // Contact form submissions
/api/admin/*         // Admin operations
/api/payments/*      // Payment processing
/api/dashboard/*     // User dashboard data
/api/stats/*         // Analytics and statistics
/api/waitlist/*      // Waitlist management
```

#### 4.2.2 Middleware Stack
```typescript
1. helmet()              // Security headers
2. cors()                // Cross-origin resource sharing
3. rateLimit()           // Request throttling
4. express.json()        // Body parsing
5. authMiddleware()      // JWT verification
6. errorHandler()        // Global error handling
```

#### 4.2.3 Models
```
server/src/models/
├── User.model.ts         # User accounts
├── Product.model.ts      # Product catalog
├── BlogPost.model.ts     # Blog content
├── Contact.model.ts      # Contact submissions
├── Payment.model.ts      # Payment records
└── Waitlist.model.ts     # Waitlist entries
```

---

## 5. Data Flow

### 5.1 Authentication Flow
```
┌─────────┐                ┌─────────┐               ┌──────────┐
│ Client  │                │  API    │               │ Database │
└────┬────┘                └────┬────┘               └────┬─────┘
     │                          │                         │
     │ POST /api/auth/login     │                         │
     │ {email, password}        │                         │
     ├─────────────────────────>│                         │
     │                          │                         │
     │                          │ Query user by email     │
     │                          ├────────────────────────>│
     │                          │                         │
     │                          │ User data               │
     │                          │<────────────────────────┤
     │                          │                         │
     │                          │ Verify password hash    │
     │                          │ Generate JWT tokens     │
     │                          │                         │
     │ 200 OK                   │                         │
     │ {accessToken, refresh}   │                         │
     │<─────────────────────────┤                         │
     │                          │                         │
     │ Store tokens in          │                         │
     │ localStorage             │                         │
     │                          │                         │
     │ GET /api/auth/me         │                         │
     │ Header: Bearer <token>   │                         │
     ├─────────────────────────>│                         │
     │                          │                         │
     │                          │ Verify JWT              │
     │                          │ Query user data         │
     │                          ├────────────────────────>│
     │                          │                         │
     │                          │ User profile            │
     │                          │<────────────────────────┤
     │                          │                         │
     │ 200 OK                   │                         │
     │ {user data}              │                         │
     │<─────────────────────────┤                         │
     │                          │                         │
```

### 5.2 API Request Flow
```
Client Request
     ↓
[CORS Middleware] → Validate origin
     ↓
[Helmet] → Add security headers
     ↓
[Rate Limiter] → Check request quota
     ↓
[Body Parser] → Parse JSON payload
     ↓
[Auth Middleware] → Verify JWT token (if protected)
     ↓
[Route Handler] → Business logic
     ↓
[Database] → Query/mutation
     ↓
[Response Handler] → Format response
     ↓
Client Response
```

### 5.3 Payment Processing Flow
```
┌─────────┐         ┌─────────┐         ┌─────────┐         ┌─────────┐
│ Client  │         │   API   │         │ Stripe  │         │   DB    │
└────┬────┘         └────┬────┘         └────┬────┘         └────┬────┘
     │                   │                   │                   │
     │ 1. Select Plan    │                   │                   │
     ├──────────────────>│                   │                   │
     │                   │                   │                   │
     │                   │ 2. Create Stripe  │                   │
     │                   │    Checkout       │                   │
     │                   ├──────────────────>│                   │
     │                   │                   │                   │
     │                   │ 3. Session URL    │                   │
     │                   │<──────────────────┤                   │
     │                   │                   │                   │
     │ 4. Redirect URL   │                   │                   │
     │<──────────────────┤                   │                   │
     │                   │                   │                   │
     │ 5. Complete       │                   │                   │
     │    Payment        │                   │                   │
     ├───────────────────┼──────────────────>│                   │
     │                   │                   │                   │
     │                   │ 6. Webhook        │                   │
     │                   │<──────────────────┤                   │
     │                   │                   │                   │
     │                   │ 7. Save           │                   │
     │                   │    Subscription   │                   │
     │                   ├───────────────────┼──────────────────>│
     │                   │                   │                   │
     │ 8. Success Page   │                   │                   │
     │<──────────────────┤                   │                   │
     │                   │                   │                   │
```

---

## 6. Database Design

### 6.1 PostgreSQL Schema

#### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    avatar_url TEXT,
    email_verified BOOLEAN DEFAULT FALSE,
    role VARCHAR(50) DEFAULT 'user',
    subscription_tier VARCHAR(50) DEFAULT 'free',
    status VARCHAR(50) DEFAULT 'active',
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Products Table
```sql
CREATE TABLE products (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    category VARCHAR(100),
    features JSONB DEFAULT '[]',
    pricing_model VARCHAR(50),
    base_price DECIMAL(10, 2),
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### Subscriptions Table
```sql
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    plan_id UUID REFERENCES pricing_plans(id),
    stripe_subscription_id VARCHAR(255),
    status VARCHAR(50) DEFAULT 'active',
    current_period_start DATE,
    current_period_end DATE,
    auto_renew BOOLEAN DEFAULT TRUE
);
```

### 6.2 MongoDB Collections

#### Blog Posts
```javascript
{
  _id: ObjectId,
  title: String,
  slug: String,
  content: String,
  author: ObjectId,
  tags: [String],
  featured_image: String,
  status: "draft" | "published",
  view_count: Number,
  created_at: Date,
  published_at: Date
}
```

#### Contacts
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  subject: String,
  message: String,
  status: "new" | "replied" | "archived",
  created_at: Date
}
```

### 6.3 Entity Relationship Diagram
```
┌─────────────┐         ┌──────────────────┐         ┌─────────────┐
│    Users    │         │  Subscriptions   │         │   Plans     │
├─────────────┤         ├──────────────────┤         ├─────────────┤
│ id (PK)     │────────<│ user_id (FK)     │>────────│ id (PK)     │
│ email       │         │ plan_id (FK)     │         │ name        │
│ password    │         │ stripe_sub_id    │         │ price       │
│ first_name  │         │ status           │         │ features    │
│ role        │         │ period_start     │         └─────────────┘
│ tier        │         │ period_end       │
└─────────────┘         └──────────────────┘
      │
      │ 1:N
      ↓
┌─────────────┐         ┌──────────────────┐
│  Payments   │         │   Blog Posts     │
├─────────────┤         ├──────────────────┤
│ id (PK)     │         │ id (PK)          │
│ user_id(FK) │         │ author_id (FK)   │
│ amount      │         │ title            │
│ stripe_id   │         │ content          │
│ status      │         │ tags             │
└─────────────┘         └──────────────────┘
```

---

## 7. API Design

### 7.1 API Endpoints

#### Authentication Endpoints
```http
POST   /api/auth/signup              # Register new user
POST   /api/auth/login               # Login with credentials
POST   /api/auth/logout              # Logout user
POST   /api/auth/refresh             # Refresh access token
POST   /api/auth/forgot-password     # Request password reset
POST   /api/auth/reset-password      # Reset password with token
POST   /api/auth/verify-email        # Verify email address
GET    /api/auth/me                  # Get current user
PUT    /api/auth/profile             # Update user profile
```

#### Product Endpoints
```http
GET    /api/products                 # List all products
GET    /api/products/:id             # Get product details
POST   /api/products                 # Create product (admin)
PUT    /api/products/:id             # Update product (admin)
DELETE /api/products/:id             # Delete product (admin)
```

#### Payment Endpoints
```http
POST   /api/payments/create-checkout # Create Stripe checkout session
POST   /api/payments/webhook         # Stripe webhook handler
GET    /api/payments/history         # Get payment history
GET    /api/payments/subscription    # Get subscription details
POST   /api/payments/cancel          # Cancel subscription
```

#### Dashboard Endpoints
```http
GET    /api/dashboard/stats          # Get user statistics
GET    /api/dashboard/tasks          # Get user tasks
POST   /api/dashboard/tasks          # Create new task
PUT    /api/dashboard/tasks/:id      # Update task
DELETE /api/dashboard/tasks/:id      # Delete task
```

### 7.2 Request/Response Format

#### Standard Success Response
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Example"
  },
  "message": "Operation successful"
}
```

#### Standard Error Response
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "statusCode": 400
}
```

### 7.3 Authentication
All protected endpoints require JWT token in Authorization header:
```http
Authorization: Bearer <access_token>
```

---

## 8. Security Architecture

### 8.1 Authentication & Authorization

#### JWT Token Strategy
```
Access Token (Short-lived):
  - Expires: 15 minutes
  - Contains: user_id, email, role
  - Used for: API authentication

Refresh Token (Long-lived):
  - Expires: 7 days
  - Contains: user_id
  - Used for: Obtaining new access tokens
  - Stored: HttpOnly cookie or localStorage
```

#### Password Security
```typescript
// Password hashing with bcrypt
const hashedPassword = await bcrypt.hash(password, 10);

// Password requirements:
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character
```

### 8.2 API Security Measures

```typescript
// 1. Helmet - Security headers
app.use(helmet());

// 2. CORS - Cross-Origin Resource Sharing
app.use(cors({
  origin: ['http://localhost:8080'],
  credentials: true
}));

// 3. Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100                    // limit each IP to 100 requests per window
});

// 4. Request size limiting
app.use(express.json({ limit: '10kb' }));

// 5. Input validation & sanitization
import { body, validationResult } from 'express-validator';
```

### 8.3 Data Protection

```
┌─────────────────────────────────────┐
│      Data Protection Layers         │
├─────────────────────────────────────┤
│ 1. HTTPS/TLS encryption in transit  │
│ 2. Password hashing (bcrypt)        │
│ 3. JWT token encryption             │
│ 4. Database encryption at rest      │
│ 5. Environment variable secrets     │
│ 6. API key rotation                 │
└─────────────────────────────────────┘
```

---

## 9. Deployment Architecture

### 9.1 Development Environment
```
┌─────────────────────────────────────┐
│     Developer Machine (Local)       │
├─────────────────────────────────────┤
│ Frontend: http://localhost:8080     │
│   - Vite dev server                 │
│   - Hot Module Replacement          │
│                                     │
│ Backend: http://localhost:5000      │
│   - tsx watch mode                  │
│   - Auto-restart on changes         │
│                                     │
│ Database:                           │
│   - PostgreSQL: localhost:5432      │
│   - MongoDB: localhost:27017        │
└─────────────────────────────────────┘
```

### 9.2 Production Architecture
```
┌──────────────────────────────────────────────────────┐
│                    Load Balancer                      │
│              (Nginx / AWS ALB / Cloudflare)          │
└─────────────┬────────────────────────┬────────────────┘
              │                        │
     ┌────────▼────────┐      ┌────────▼────────┐
     │  Frontend CDN   │      │   API Servers   │
     │  (Vercel/       │      │   (Node.js)     │
     │   Netlify/      │      │                 │
     │   Cloudflare)   │      │  Auto-scaling   │
     └─────────────────┘      │  PM2/Docker     │
                              └────────┬─────────┘
                                       │
                      ┌────────────────┼────────────────┐
                      │                │                │
              ┌───────▼──────┐  ┌─────▼──────┐  ┌─────▼──────┐
              │  PostgreSQL  │  │  MongoDB   │  │   Redis    │
              │  (Primary)   │  │  (Atlas)   │  │  (Cache)   │
              └──────────────┘  └────────────┘  └────────────┘
```

### 9.3 Docker Deployment
```yaml
# docker-compose.yml structure
services:
  frontend:
    - Build: Vite production build
    - Serve: Nginx static server
    - Port: 80/443

  backend:
    - Runtime: Node.js 18
    - Process: PM2 cluster mode
    - Port: 5000
    - Health checks enabled

  postgres:
    - Image: postgres:15
    - Volume: Persistent data
    - Backup: Automated daily

  redis:
    - Image: redis:7
    - Purpose: Session cache
```

### 9.4 CI/CD Pipeline
```
┌─────────────┐
│  Git Push   │
│  to GitHub  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   GitHub    │
│   Actions   │
│             │
│  - Lint     │
│  - Test     │
│  - Build    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Deploy    │
│             │
│ Frontend:   │
│  → Vercel   │
│             │
│ Backend:    │
│  → Railway/ │
│    Render   │
└─────────────┘
```

---

## 10. Scalability & Performance

### 10.1 Frontend Optimization

```typescript
// Code Splitting
const Dashboard = lazy(() => import('./pages/Dashboard'));

// Image Optimization
- Lazy loading images
- WebP format with fallbacks
- Responsive images with srcset

// Bundle Optimization
- Tree shaking (Vite)
- Minification
- Gzip compression
- CDN delivery
```

### 10.2 Backend Optimization

```typescript
// Caching Strategy
1. Redis caching for:
   - User sessions
   - Frequently accessed data
   - API response cache

2. Database query optimization:
   - Indexed columns
   - Connection pooling
   - Query result caching

3. CDN caching:
   - Static assets
   - API responses (where appropriate)
```

### 10.3 Database Optimization

```sql
-- Indexing Strategy
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_subscriptions_user ON subscriptions(user_id);
CREATE INDEX idx_payments_user ON payments(user_id);
CREATE INDEX idx_blog_published ON blog_posts(published_at);

-- Query Optimization
- Use EXPLAIN ANALYZE for slow queries
- Implement pagination for large datasets
- Use connection pooling
- Read replicas for scaling reads
```

### 10.4 Monitoring & Logging

```typescript
// Application Monitoring
- Error tracking: Sentry
- Performance: New Relic / DataDog
- Uptime: Pingdom / UptimeRobot
- Analytics: Google Analytics / Mixpanel

// Logging Strategy
- Structured logging (JSON format)
- Log levels: ERROR, WARN, INFO, DEBUG
- Centralized log aggregation
- Retention policy: 30 days
```

### 10.5 Scalability Considerations

```
Horizontal Scaling:
├── Frontend: CDN + Multiple edge locations
├── Backend: Load balancer + Multiple API instances
├── Database: Read replicas + Sharding (if needed)
└── Cache: Redis cluster

Vertical Scaling:
├── Increase server resources as needed
└── Optimize database queries and indices
```

---

## 11. Key Architectural Decisions

### 11.1 Why React?
- ✅ Component reusability
- ✅ Large ecosystem
- ✅ Virtual DOM performance
- ✅ Strong TypeScript support
- ✅ Excellent developer experience

### 11.2 Why Node.js + Express?
- ✅ JavaScript full-stack
- ✅ Non-blocking I/O
- ✅ Large package ecosystem
- ✅ Easy to scale
- ✅ Good performance for I/O-bound operations

### 11.3 Why PostgreSQL + MongoDB?
- PostgreSQL for:
  - User accounts
  - Financial transactions
  - Subscriptions (ACID compliance needed)

- MongoDB for:
  - Blog content
  - Analytics data
  - Flexible schema data

### 11.4 Why JWT Authentication?
- ✅ Stateless authentication
- ✅ Scales horizontally
- ✅ Mobile-friendly
- ✅ Standard-based
- ✅ Includes refresh token strategy

---

## 12. Future Enhancements

### 12.1 Planned Features
- Real-time notifications (WebSocket)
- Advanced AI recommendations engine
- Team collaboration features
- Mobile apps (React Native)
- Integration marketplace
- Advanced analytics dashboard

### 12.2 Technical Improvements
- GraphQL API option
- Microservices architecture
- Event-driven architecture (message queues)
- Machine learning model integration
- Advanced caching strategies
- Real-time data synchronization

---

## 13. Development Guidelines

### 13.1 Code Standards
```typescript
// TypeScript strict mode enabled
// ESLint + Prettier for code formatting
// Naming conventions:
//   - Components: PascalCase
//   - Functions: camelCase
//   - Constants: UPPER_SNAKE_CASE
//   - Files: kebab-case or PascalCase
```

### 13.2 Testing Strategy
```
Unit Tests:
  - Jest for backend
  - Vitest for frontend
  - Coverage target: 80%+

Integration Tests:
  - API endpoint tests
  - Database integration tests

E2E Tests:
  - Playwright / Cypress
  - Critical user flows
```

### 13.3 Version Control
```
Branching Strategy:
  - main: Production code
  - develop: Development branch
  - feature/*: Feature branches
  - hotfix/*: Emergency fixes

Commit Convention:
  - feat: New feature
  - fix: Bug fix
  - docs: Documentation
  - refactor: Code refactoring
  - test: Test updates
```

---

## 14. Contact & Documentation

### 14.1 Additional Resources
- API Documentation: `/API.md`
- Developer Guide: `/DEVELOPER_GUIDE.md`
- Deployment Guide: `/DEPLOYMENT.md`
- Quick Start: `/QUICK_START.md`

### 14.2 Architecture Diagram Files
System diagrams created using:
- Mermaid.js (for flowcharts)
- Draw.io (for complex diagrams)
- Excalidraw (for quick sketches)

---

**Document Version**: 1.0  
**Last Updated**: January 19, 2026  
**Maintained By**: Trevixa Team
