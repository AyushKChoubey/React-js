# Auth Flow Backend API

Complete authentication backend with Express.js, MongoDB, and JWT.

## Features

- ✅ User registration with validation
- ✅ User login with JWT tokens
- ✅ Password hashing with bcryptjs
- ✅ Protected routes with middleware
- ✅ CORS enabled
- ✅ Input validation
- ✅ Comprehensive error handling

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password**: bcryptjs
- **Validation**: express-validator
- **CORS**: cors

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/auth_flow
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

## Running the Server

### Development (with auto-reload)
```bash
npm run dev
```

### Production
```bash
npm start
```

## API Endpoints

### Public Endpoints

**Register User**
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Login User**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Protected Endpoints

**Get Current User**
```
GET /api/auth/me
Authorization: Bearer <token>
```

**Logout**
```
POST /api/auth/logout
Authorization: Bearer <token>
```

### Health Check

```
GET /api/health
```

## Project Structure

```
server/
├── config/
│   └── database.js           # MongoDB connection
├── controllers/
│   └── authController.js     # Auth logic
├── middleware/
│   ├── auth.js              # JWT verification
│   └── validators.js        # Input validation
├── models/
│   └── User.js              # User schema
├── routes/
│   └── authRoutes.js        # Auth routes
├── index.js                 # Express app
├── .env                     # Environment config
├── .gitignore
├── package.json
└── README.md
```

## Database Schema

### User Collection

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling

All errors return JSON in this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## Response Format

Successful responses return JSON:

```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

## Security

- Passwords are hashed with bcryptjs (10 salt rounds)
- JWT tokens for stateless authentication
- Input validation on all endpoints
- CORS configured for frontend only
- Protected routes using JWT middleware

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running (`mongod`)
- Check MONGODB_URI in .env
- For Atlas, verify IP whitelist

### Port Already in Use
```bash
# Change PORT in .env or kill process on port 5000
netstat -ltnp | grep 5000
```

### JWT Errors
- Verify JWT_SECRET is set
- Check token format: `Authorization: Bearer <token>`
- Tokens expire based on JWT_EXPIRE setting

## Next Steps

1. Install dependencies: `npm install`
2. Setup MongoDB locally or use Atlas
3. Configure `.env` file
4. Run `npm run dev`
5. Test endpoints with Postman or curl

## Resources

- [Express Documentation](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [JWT Documentation](https://jwt.io)
- [bcryptjs Documentation](https://github.com/dcodeIO/bcrypt.js)

---

**Happy coding! 🚀**
