# Todo REST API

A production-ready Todo REST API built with Node.js, Express, and MongoDB. This project demonstrates modern backend development practices including proper error handling, authentication, and clean code architecture.

## 🚀 Features

- **User Authentication**: JWT-based authentication with access and refresh tokens
- **CRUD Operations**: Complete Create, Read, Update, Delete operations for todos
- **Security**: Password hashing with bcrypt, HTTP-only cookies
- **Error Handling**: Centralized error handling with custom error classes
- **Validation**: Input validation and sanitization
- **Production Ready**: Environment-based configuration and security best practices

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📋 Production-Level Practices Implemented

### 1. **Async Handler Pattern**
- Custom `asyncHandler` wrapper for handling async operations
- Eliminates repetitive try-catch blocks
- Centralized error propagation

### 2. **Custom API Response Structure**
```javascript
class ApiResponse {
    constructor(statusCode, data, message = "Success"){
        this.statusCode = statusCode
        this.data = data
        this.message = message
        this.success = statusCode < 400
    }
}
```

### 3. **Custom Error Handling**
- `ApiError` class extending native Error
- Consistent error structure across the application
- Environment-based error details (stack traces in development only)

### 4. **Middleware Architecture**
- Authentication middleware with JWT verification
- Error handling middleware
- CORS configuration
- Cookie parser and body parsing

### 5. **Security Best Practices**
- Password hashing with salt rounds
- HTTP-only cookies for token storage
- Environment-based security settings
- Input validation and sanitization

### 6. **Database Modeling**
- Mongoose schemas with validation
- Pre-save middleware for password hashing
- Instance methods for password comparison and token generation
- Proper indexing and relationships

## 📁 Project Structure

```
project/
├── controller/
│   ├── user.controller.js      # User authentication logic
│   ├── todo.controller.js      # Todo CRUD operations
│   └── healthcheck.controller.js
├── models/
│   ├── user.model.js          # User schema with auth methods
│   └── todo.model.js          # Todo schema
├── routes/
│   ├── user.routes.js         # Authentication routes
│   ├── todo.routes.js         # Todo CRUD routes
│   └── healthcheck.routes.js
├── middlewares/
│   ├── auth.middleware.js     # JWT verification
│   └── Errors.middlewares.js  # Global error handler
├── utils/
│   ├── asyncHandler.js        # Async wrapper utility
│   ├── ApiResponse.js         # Standardized response format
│   └── ApiError.js           # Custom error class
├── db/
│   └── index.js              # Database connection
├── app.js                    # Express app configuration
├── index.js                  # Server entry point
└── package.json
```

## 🔧 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| POST | `/api/auth/logout` | Logout user | Yes |
| POST | `/api/auth/refresh-token` | Refresh access token | No |
| POST | `/api/auth/change-password` | Change password | Yes |
| GET | `/api/auth/current-user` | Get current user | Yes |
| PATCH | `/api/auth/update-account` | Update account details | Yes |

### Todos
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/todos` | Get all user todos | Yes |
| GET | `/api/todos/:id` | Get specific todo | Yes |
| POST | `/api/todos` | Create new todo | Yes |
| PATCH | `/api/todos/:id` | Update todo | Yes |
| DELETE | `/api/todos/:id` | Delete todo | Yes |

### Health Check
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/healthcheck` | Server health status | No |

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud)
- npm or yarn

## 📝 Environment Variables

See `example.env` for all required environment variables.

## 🔒 Authentication Flow

1. **Register**: Create account with email/password
2. **Login**: Receive access token (15min) and refresh token (7 days)
3. **Access Protected Routes**: Include access token in Authorization header
4. **Token Refresh**: Use refresh token to get new access token when expired

### Token Usage
```bash
# In headers
Authorization: Bearer <your-access-token>

# Or tokens are automatically handled via HTTP-only cookies
```

## 📖 Example API Usage

### Register User
```bash
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Create Todo
```bash
POST /api/todos
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Learn Node.js",
  "description": "Complete the todo API project"
}
```

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

**Your Name**
- GitHub: [@yhetgardi](https://github.com/hetgardi)
- Email: hetgardi0000@gmail.com
