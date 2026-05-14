# React Authentication Flow Application

A complete authentication system built with React and React Router, featuring login, registration, protected routes, and session management.

## Features

✅ **User Authentication**
- Login with email and password
- User registration with validation
- Secure password requirements
- Session persistence using localStorage

✅ **Protected Routes**
- Dashboard accessible only to authenticated users
- Automatic redirection to login for unauthenticated access
- Loading states during auth verification

✅ **Form Validation**
- Email format validation
- Password requirements (minimum 6 characters)
- Password confirmation on registration
- Real-time error messaging

✅ **User Experience**
- Beautiful gradient UI with modern design
- Loading indicators and spinners
- Responsive design for mobile and desktop
- Error handling and display

✅ **State Management**
- React Context API for authentication state
- Custom `useAuth` hook for easy access
- Automatic logout and session clearing

## Project Structure

```
src/
├── components/
│   └── ProtectedRoute.jsx          # Protected route wrapper component
├── context/
│   └── AuthContext.jsx              # Authentication context and provider
├── hooks/
│   └── useAuth.js                   # Custom hook for auth context
├── pages/
│   ├── Home.jsx                     # Landing page
│   ├── Login.jsx                    # Login page
│   ├── Register.jsx                 # Registration page
│   └── Dashboard.jsx                # Protected dashboard page
├── styles/
│   ├── Auth.css                     # Authentication pages styles
│   ├── Dashboard.css                # Dashboard styles
│   └── Home.css                     # Home page styles
├── App.jsx                          # Main app with routing
├── App.css                          # Global app styles
├── index.css                        # Global styles
└── main.jsx                         # Entry point
```

## Authentication Flow

### 1. **Landing Page (/)**
- Home page with navigation
- Shows login/register links for unauthenticated users
- Shows dashboard link for authenticated users

### 2. **Registration (/register)**
- User enters email, password, and confirms password
- Form validation:
  - Email format validation
  - Password minimum length (6 characters)
  - Password confirmation match
- On success: User is logged in and redirected to dashboard

### 3. **Login (/login)**
- User enters email and password
- Form validation for required fields
- Demo credentials available on the page
- On success: User is logged in and redirected to dashboard

### 4. **Dashboard (/dashboard)**
- Protected route - only accessible when authenticated
- Displays user information (email, name, ID)
- Shows features list
- Logout button available

## Component Details

### AuthContext (src/context/AuthContext.jsx)
Manages global authentication state:
- `user`: Current user object or null
- `loading`: Loading state during auth operations
- `error`: Error message if authentication fails
- `isAuthenticated`: Boolean indicating if user is logged in

**Methods:**
- `login(email, password)`: Authenticate user
- `register(email, password, confirmPassword)`: Register new user
- `logout()`: Clear user session
- `clearError()`: Clear error message

### useAuth Hook (src/hooks/useAuth.js)
Custom hook to access authentication context:
```javascript
const { user, login, register, logout, isAuthenticated, loading, error } = useAuth();
```

### ProtectedRoute (src/components/ProtectedRoute.jsx)
Wrapper component that:
- Checks if user is authenticated
- Shows loading state while checking
- Redirects to login if not authenticated
- Renders protected content if authenticated

## Authentication Methods

### Login
```javascript
const { login } = useAuth();
try {
  await login('email@example.com', 'password123');
  // User is now authenticated
} catch (error) {
  console.error('Login failed:', error);
}
```

### Register
```javascript
const { register } = useAuth();
try {
  await register('email@example.com', 'password123', 'password123');
  // User is now registered and authenticated
} catch (error) {
  console.error('Registration failed:', error);
}
```

### Logout
```javascript
const { logout } = useAuth();
logout();
// User session is cleared, redirected to login
```

## Session Management

User sessions are persisted using browser's localStorage:
- User data is saved to localStorage when logged in
- User data is restored from localStorage on app load
- localStorage is cleared when user logs out

## Demo Credentials

For testing, use these demo credentials:
- **Email:** demo@example.com
- **Password:** password123

## Validation Rules

### Email
- Must be in valid email format (contain @)
- Required field

### Password
- Minimum 6 characters
- Required field
- Must match confirmation password (on registration)

## Usage

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Navigate to:**
   - Home: http://localhost:5173/
   - Register: http://localhost:5173/register
   - Login: http://localhost:5173/login
   - Dashboard: http://localhost:5173/dashboard (requires authentication)

## Styling

The application uses a modern gradient color scheme:
- **Primary Color:** #667eea (Purple)
- **Secondary Color:** #764ba2 (Dark Purple)
- **Text Color:** #333 (Dark Gray)
- **Background:** Linear gradient from purple to dark purple

All components are fully responsive and work on mobile, tablet, and desktop devices.

## Future Enhancements

- [ ] Real backend API integration
- [ ] JWT token-based authentication
- [ ] Password reset functionality
- [ ] User profile editing
- [ ] Social login integration (Google, GitHub)
- [ ] Two-factor authentication
- [ ] Role-based access control
- [ ] Email verification
- [ ] Remember me functionality

## Technologies Used

- **React** - UI library
- **React Router v6** - Client-side routing
- **Context API** - State management
- **localStorage** - Session persistence
- **CSS3** - Styling with gradients and animations

## Notes

- This is a demo implementation. For production, connect to a real backend API
- Implement proper JWT token handling
- Never store sensitive data in localStorage
- Add HTTPS for secure communication
- Implement CSRF protection
- Use secure password hashing on backend

---

Created with React and React Router for learning authentication patterns.
