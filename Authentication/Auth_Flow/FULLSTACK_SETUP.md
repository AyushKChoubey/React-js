# Full Stack Authentication System - Setup Guide

## 📋 Project Overview

This is a **complete full-stack authentication system** featuring:

### Frontend (React + React Router)
- ✅ Login & Registration pages
- ✅ Protected routes with JWT token verification
- ✅ Session persistence
- ✅ Amazon-style UI design
- ✅ Form validation
- ✅ Error handling

### Backend (Node.js + Express + MongoDB)
- ✅ User registration with email validation
- ✅ Login with JWT tokens
- ✅ Password hashing with bcryptjs
- ✅ Protected API routes
- ✅ CORS configuration
- ✅ Input validation
- ✅ Error handling

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js 14+ and npm
- MongoDB (local or MongoDB Atlas account)

### Option 1: Local MongoDB

#### Install MongoDB Community Edition
- **Windows**: Download from https://www.mongodb.com/try/download/community
- **Mac**: `brew install mongodb-community`
- **Linux**: Follow official MongoDB docs

#### Start MongoDB
```bash
# Windows
# Open MongoDB Shell or use Compass

# Mac/Linux
brew services start mongodb-community
# or
mongod
```

### Option 2: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `.env` in `server/` folder with your connection string

---

## 📁 Project Structure

```
Auth_Flow/
├── src/                          # Frontend (React)
│   ├── context/
│   │   └── AuthContext.jsx       # Auth state management
│   ├── hooks/
│   │   └── useAuth.js            # Custom auth hook
│   ├── components/
│   │   └── ProtectedRoute.jsx    # Route protection wrapper
│   ├── pages/
│   │   ├── Home.jsx              # Landing page
│   │   ├── Login.jsx             # Login page
│   │   ├── Register.jsx          # Registration page
│   │   └── Dashboard.jsx         # Protected dashboard
│   ├── styles/
│   │   ├── Auth.css              # Auth page styles
│   │   ├── Dashboard.css         # Dashboard styles
│   │   └── Home.css              # Home page styles
│   ├── App.jsx                   # Main routing
│   ├── main.jsx                  # Entry point
│   └── package.json
│
├── server/                       # Backend (Node.js/Express)
│   ├── config/
│   │   └── database.js           # MongoDB connection
│   ├── controllers/
│   │   └── authController.js     # Auth logic
│   ├── middleware/
│   │   ├── auth.js               # JWT verification
│   │   └── validators.js         # Input validation
│   ├── models/
│   │   └── User.js               # User schema
│   ├── routes/
│   │   └── authRoutes.js         # Auth endpoints
│   ├── index.js                  # Express server
│   ├── .env                      # Environment variables
│   └── package.json
│
├── .env                          # Frontend env variables
└── ...
```

---

## 🔧 Installation & Setup

### Step 1: Install Frontend Dependencies

```bash
cd Auth_Flow
npm install
```

### Step 2: Setup Frontend Environment

Create/Update `.env` file in `Auth_Flow/` root:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 4: Setup Backend Environment

Create/Update `.env` file in `server/` folder:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration (local)
MONGODB_URI=mongodb://localhost:27017/auth_flow

# OR MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/auth_flow?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

---

## 🎯 Running the Application

### Terminal 1: Start Backend Server

```bash
cd server
npm run dev
# or
npm start
```

Expected output:
```
╔═══════════════════════════════════════════════════════════════╗
║          Auth Flow Backend Server Started 🚀                  ║
║                                                               ║
║  Server: http://localhost:5000                                ║
║  Env: development                                             ║
║  MongoDB: mongodb://localhost:27017/auth_flow                ║
╚═══════════════════════════════════════════════════════════════╝
```

### Terminal 2: Start Frontend Dev Server

```bash
# From Auth_Flow root (not in server folder)
npm run dev
```

Access the app at: **http://localhost:5173**

---

## 📡 API Endpoints

### Authentication Routes

#### 1. Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}

Response (201):
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### 2. Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### 3. Get Current User
```
GET /api/auth/me
Authorization: Bearer <your_token>

Response (200):
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### 4. Logout
```
POST /api/auth/logout
Authorization: Bearer <your_token>

Response (200):
{
  "success": true,
  "message": "Logged out successfully"
}
```

#### 5. Health Check
```
GET /api/health

Response (200):
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:45.123Z"
}
```

---

## 🔐 Security Features

✅ **Password Hashing**: Passwords hashed with bcryptjs (10 salt rounds)  
✅ **JWT Authentication**: Secure token-based authentication  
✅ **Input Validation**: All inputs validated with express-validator  
✅ **CORS Protection**: Configured to accept requests only from frontend  
✅ **Error Handling**: Comprehensive error handling without exposing sensitive info  
✅ **Protected Routes**: Private routes require valid JWT token  

---

## 📊 Database Schema

### User Model

```javascript
{
  _id: ObjectId,
  name: String (required, 2-50 chars),
  email: String (required, unique, email format),
  password: String (required, 6+ chars, hashed),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

---

## 🧪 Testing the Application

### Test Flow 1: Register New User
1. Go to http://localhost:5173/register
2. Enter name, email, password
3. Click Register
4. Should redirect to dashboard

### Test Flow 2: Login Existing User
1. Go to http://localhost:5173/login
2. Enter email and password
3. Click Login
4. Should redirect to dashboard

### Test Flow 3: Session Persistence
1. After login, refresh the page
2. Should remain logged in (session persists)

### Test Flow 4: Protected Route
1. Logout or clear localStorage
2. Try to access http://localhost:5173/dashboard
3. Should redirect to login page

### Using Postman/curl

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Get Current User (replace TOKEN with actual token)
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

---

## 🛠️ Development Commands

### Frontend
```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Linting
npm run lint
```

### Backend
```bash
# Development with auto-reload
npm run dev

# Production start
npm start
```

---

## 🚀 Deployment Guide

### Deploy Frontend (Vercel, Netlify)

1. Build the frontend:
```bash
npm run build
```

2. Deploy `dist/` folder to Vercel/Netlify

3. Set environment variable in hosting:
```
VITE_API_URL=https://your-backend-url.com/api
```

### Deploy Backend (Heroku, Railway, Render)

1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables:
```env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-secret-key
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-url.com
```
4. Deploy!

---

## 🐛 Troubleshooting

### Frontend Can't Connect to Backend
- Verify backend is running on port 5000
- Check CORS_ORIGIN in backend .env matches frontend URL
- Check browser console for CORS errors

### MongoDB Connection Failed
- Verify MongoDB is running (mongod process)
- Check MONGODB_URI in .env is correct
- For MongoDB Atlas, whitelist your IP

### JWT Token Expired
- Tokens expire based on JWT_EXPIRE setting
- User needs to login again
- Can implement refresh tokens for seamless experience

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf dist .vite
```

---

## 📚 Technology Stack

### Frontend
- React 19
- React Router v6
- Context API (state management)
- Vite (bundler)
- CSS3 (Amazon-inspired design)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (jsonwebtoken)
- bcryptjs (password hashing)
- express-validator (input validation)
- CORS

---

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [React Router v6](https://reactrouter.com)
- [Express.js Documentation](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [JWT.io](https://jwt.io)
- [CORS Documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

## 📝 Future Enhancements

- [ ] Refresh token implementation
- [ ] Password reset functionality
- [ ] Email verification
- [ ] Two-factor authentication
- [ ] Social login (Google, GitHub)
- [ ] User profile editing
- [ ] Password change
- [ ] Admin panel
- [ ] Rate limiting
- [ ] Comprehensive logging

---

## 📄 License

MIT License

---

## ❓ Support

For issues and questions, please:
1. Check the troubleshooting section
2. Review the code comments
3. Check browser/server console logs
4. Verify all environment variables are set correctly

---

**Happy coding! 🎉**
