# Store Rating Platform 🌟

**A Complete Full-Stack Store Rating Application**

A modern, production-ready web application that allows users to browse stores and submit ratings. Built with React, TypeScript, Node.js, Express, and PostgreSQL, featuring role-based access control and real-time rating functionality.

![Platform Status](https://img.shields.io/badge/Status-Production_Ready-brightgreen)
![Frontend](https://img.shields.io/badge/Frontend-React_18_+_TypeScript-blue)
![Backend](https://img.shields.io/badge/Backend-Node.js_+_Express-green)
![Database](https://img.shields.io/badge/Database-PostgreSQL_(Neon)-orange)
![UI](https://img.shields.io/badge/UI-Tailwind_CSS_+_shadcn/ui-purple)

## ✨ Key Features

### 🔐 Authentication & Security
- **JWT-based authentication** with refresh tokens
- **Role-based access control (RBAC)** - Admin, User, Store Owner
- **Secure password hashing** with bcrypt
- **Password strength validation** and form validation
- **Rate limiting** on authentication endpoints
- **CORS protection** and security headers

### 👥 User Roles & Capabilities

#### 🛡️ System Administrator
- **User Management**: Add, view, and manage all users
- **Store Management**: Create and manage all stores  
- **Analytics Dashboard**: View platform statistics and metrics
- **Advanced Filtering**: Search and filter users and stores
- **System Overview**: Monitor platform health and activity

#### 👤 Regular User
- **Account Management**: Register, login, and update profile
- **Store Discovery**: Browse all stores with search and filtering
- **Interactive Rating**: Submit and update ratings (1-5 stars) with real-time feedback
- **Personal History**: View and manage your own ratings
- **Responsive Experience**: Optimized for desktop and mobile

#### 🏪 Store Owner
- **Store Analytics**: View detailed statistics for owned stores
- **Rating Insights**: See average ratings and rating breakdowns
- **Customer Feedback**: View individual user ratings and reviews
- **Performance Tracking**: Monitor store rating trends over time

## 🛠 Tech Stack

### Backend
- **Node.js** with Express.js
- **PostgreSQL** (Neon) database
- **JWT** for authentication
- **bcrypt** for password hashing
- **Express Validator** for input validation
- **Helmet** for security headers
- **Rate Limiting** for API protection

### Frontend
- **React** with TypeScript
- **shadcn/ui** components with Tailwind CSS
- **React Router** for navigation
- **Axios** for API calls
- **React Hook Form** for form management
- **Zustand** for state management
- **Vite** as build tool

## 📋 Prerequisites

- Node.js (v16 or higher)
- PostgreSQL database (local or Neon cloud)
- npm or yarn package manager

## 🔧 Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd store-rating-platform
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your configuration
# Required: DATABASE_URL, JWT_SECRET, JWT_REFRESH_SECRET
```

### 3. Database Setup

```bash
# Connect to your PostgreSQL database and run the schema
psql -U <username> -d <database> -f src/database/schema.sql

# Or use any PostgreSQL client to execute the schema.sql file
```

### 4. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

### 5. Install root dependencies

```bash
# Go back to root directory
cd ..

# Install concurrently for running both servers
npm install
```

## 🚀 Running the Application

### Development Mode

```bash
# From root directory - runs both frontend and backend
npm run dev

# Or run separately:

# Backend only (from backend directory)
cd backend && npm run dev

# Frontend only (from frontend directory)
cd frontend && npm start
```

### Production Mode

```bash
# Backend
cd backend
npm start

# Frontend
cd frontend
npm run build
npm run serve
```

## 🌱 Seeding the Database

In development mode, you can seed the database with sample data:

```bash
# Make a POST request to:
POST http://localhost:5000/api/dev/seed

# Or use curl:
curl -X POST http://localhost:5000/api/dev/seed
```

This will create:
- 1 Admin user
- 5 Normal users
- 2 Store owners
- 5 Stores (2 assigned to owners)
- 15 Sample ratings

### Default Credentials After Seeding

- **Admin**: admin@storerating.com / Password123!
- **User**: john@example.com / Password123!
- **Store Owner**: alice@storeowner.com / Password123!

## 📁 Project Structure

```
store-rating-platform/
├── backend/
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Route controllers
│   │   ├── database/       # Database schema
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Data models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utility functions
│   │   ├── validators/     # Input validators
│   │   └── server.js       # Main server file
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── layouts/        # Layout components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # State management
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utility functions
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   └── package.json
├── package.json
└── README.md
```

## 🎪 Live Demo

### Quick Start Demo

1. **Access the Application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health Check: http://localhost:5000/health

2. **Test User Accounts** (after seeding):
   ```
   👑 Admin Account:
   Email: admin@storerating.com
   Password: Password123!
   Features: User management, store management, analytics dashboard
   
   👤 Regular User Account:
   Email: john@example.com
   Password: Password123!
   Features: Browse stores, rate stores, search functionality
   
   🏪 Store Owner Account:
   Email: alice@storeowner.com
   Password: Password123!
   Features: Store analytics, customer ratings, performance insights
   ```

3. **Demo Flow**:
   - **Login** → Choose any role to test different features
   - **Admin**: View dashboard stats, manage users and stores
   - **User**: Browse stores, click stars to rate (1-5), search stores
   - **Store Owner**: View store performance, customer ratings, analytics

### 🌟 Rating System Demo

**For Regular Users**:
1. Login with `john@example.com` / `Password123!`
2. Browse stores with real data from database
3. **Click stars (1-5) to rate any store** - instant updates!
4. See your rating alongside store averages
5. Update ratings anytime by clicking different stars
6. Search stores by name or address

**Features Working**:
- ✅ Interactive 5-star rating system
- ✅ Real-time rating updates
- ✅ Database persistence (Neon PostgreSQL)
- ✅ User rating history
- ✅ Store average calculations
- ✅ Search and filtering

## 🎯 Current Features Status

### ✅ Completed & Fully Functional

**Backend (100%)**:
- ✅ Complete REST API with all endpoints
- ✅ JWT authentication with refresh tokens
- ✅ Role-based access control (RBAC)
- ✅ Database integration with Neon PostgreSQL
- ✅ Input validation and error handling
- ✅ Security features (CORS, rate limiting, etc.)
- ✅ Database seeding with sample data

**Frontend (95%)**:
- ✅ React + TypeScript application
- ✅ Modern UI with shadcn/ui + Tailwind CSS
- ✅ Authentication flows (login/register/logout)
- ✅ Role-based dashboard routing
- ✅ **Interactive rating system** with real-time updates
- ✅ Store browsing and search functionality
- ✅ Responsive design for all screen sizes
- ✅ State management with Zustand

**Database (100%)**:
- ✅ Complete schema with proper relationships
- ✅ Sample data (8 users, 5 stores, 15+ ratings)
- ✅ Optimized queries and indexes
- ✅ Data validation and constraints

### 🚧 Enhancement Opportunities
- Advanced admin CRUD interfaces
- Real-time notifications
- Email verification
- Advanced analytics and reporting
- File upload for store images
- Review text comments (in addition to ratings)

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token

### Users
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/password` - Update password
- `GET /api/users/ratings` - Get user's ratings

### Stores
- `GET /api/stores` - List all stores
- `GET /api/stores/:id` - Get store details
- `POST /api/stores/:storeId/rate` - Rate a store

### Admin
- `GET /api/admin/dashboard-stats` - Dashboard statistics
- `GET /api/admin/users` - List all users
- `POST /api/admin/users` - Create new user
- `GET /api/admin/stores` - List all stores
- `POST /api/admin/stores` - Create new store

### Store Owner
- `GET /api/owner/dashboard` - Owner dashboard
- `GET /api/owner/stores/:storeId/ratings` - Store ratings

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Rate limiting on authentication endpoints
- Input validation and sanitization
- SQL injection protection
- XSS protection with Helmet
- CORS configuration

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📝 Environment Variables

### Backend (.env)

```env
# Database
DATABASE_URL=postgresql://username:password@host/database?sslmode=require

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-refresh-secret
JWT_REFRESH_EXPIRES_IN=30d

# CORS
FRONTEND_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=900000
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

## 🚢 Deployment

### Backend Deployment (Render/Heroku)

1. Set environment variables in deployment platform
2. Ensure PostgreSQL database is accessible
3. Set NODE_ENV=production
4. Deploy using Git integration or CLI

### Frontend Deployment (Vercel/Netlify)

1. Set VITE_API_URL to your backend URL
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy using Git integration or CLI

### Database (Neon)

1. Create a Neon PostgreSQL database
2. Run schema.sql to create tables
3. Update DATABASE_URL in backend .env

## 🔧 Troubleshooting

### Common Issues & Solutions

#### **Login Issues**
- **Problem**: "Login successful" but no redirect
- **Solution**: Check browser console for errors, clear localStorage, restart servers
- **Command**: `localStorage.clear()` in browser console

#### **Database Connection Issues**
- **Problem**: "Database connection failed"
- **Solutions**:
  ```bash
  # Test database connection
  cd backend
  node -e "const db = require('./src/config/database'); db.query('SELECT NOW()').then(r => console.log('✅ DB Connected:', r.rows[0])).catch(e => console.log('❌ DB Error:', e.message))"
  ```
  - Verify `DATABASE_URL` in `.env` file
  - Ensure database is accessible and running
  - Check firewall/network settings for cloud databases

#### **Port Already in Use**
- **Problem**: "EADDRINUSE: address already in use ::5000"
- **Solutions**:
  ```bash
  # Kill process using port 5000
  npx kill-port 5000
  
  # Or find and kill manually
  netstat -ano | findstr :5000
  taskkill /PID <PID_NUMBER> /F
  ```

#### **Frontend Build Errors**
- **Problem**: TypeScript or build errors
- **Solutions**:
  ```bash
  # Clear node_modules and reinstall
  cd frontend
  rm -rf node_modules package-lock.json
  npm install
  
  # Clear Vite cache
  rm -rf node_modules/.vite
  ```

#### **API Connection Issues**
- **Problem**: Frontend can't connect to backend API
- **Solutions**:
  - Verify backend is running on port 5000
  - Check `VITE_API_URL` in frontend `.env`
  - Test API: `curl http://localhost:5000/health`
  - Check CORS settings in backend

### **Debug Commands**

```bash
# Test backend health
curl http://localhost:5000/health

# Test authentication
curl -X POST -H "Content-Type: application/json" \
  -d '{"email":"admin@storerating.com","password":"Password123!"}' \
  http://localhost:5000/api/auth/login

# Reseed database
curl -X POST http://localhost:5000/api/dev/seed

# Check running processes
netstat -ano | findstr :5000
netstat -ano | findstr :3000
```

### **Reset Everything**

If you encounter persistent issues:

```bash
# Stop all processes
pkill -f node

# Clean all node_modules
rm -rf node_modules backend/node_modules frontend/node_modules
rm -rf package-lock.json backend/package-lock.json frontend/package-lock.json

# Reinstall everything
npm install
cd backend && npm install
cd ../frontend && npm install

# Clear browser data
# Go to browser → F12 → Application → Storage → Clear storage

# Restart servers
cd ../
npm run dev
```

## 🎓 Development Tips

### **Useful Commands**

```bash
# Check if servers are running
curl http://localhost:5000/health    # Backend
curl http://localhost:3000           # Frontend

# View backend logs
cd backend && npm run dev

# View frontend logs  
cd frontend && npm start

# Database operations
cd backend
node create-schema.js               # Create database schema
curl -X POST http://localhost:5000/api/dev/seed  # Seed data
```

### **Code Structure Tips**

- **Backend**: Follow MVC pattern (Models, Views, Controllers)
- **Frontend**: Component-based architecture with TypeScript
- **Database**: Use parameterized queries to prevent SQL injection
- **Authentication**: JWT tokens with refresh token strategy
- **Styling**: Tailwind CSS with shadcn/ui component library

### **Feature Development**

1. **Backend First**: Create API endpoints with proper validation
2. **Database**: Ensure proper relationships and constraints
3. **Frontend**: Build UI components and integrate with API
4. **Testing**: Test both API endpoints and UI interactions

## 📊 Performance & Monitoring

### **Database Performance**
- Indexes created on frequently queried columns
- Optimized queries with proper JOINs
- Connection pooling configured

### **API Performance**
- Rate limiting implemented
- Response compression enabled
- Proper HTTP status codes

### **Frontend Performance**
- Vite for fast builds and HMR
- Component lazy loading
- Optimized bundle size

## 📄 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For issues and questions, please create an issue in the repository.

## 🔄 Version History

- v1.0.0 - Initial release with all core features

---

Built with ❤️ for the Store Rating Platform Challenge
