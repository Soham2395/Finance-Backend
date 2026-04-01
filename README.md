# Finance Data Processing and Access Control Backend

A highly resilient and secure Node.js & MongoDB backend designed for managing financial records with strict Role-Based Access Control (RBAC).

## 🚀 Features

- **Role-Based Access Control (RBAC)**: Secure routes utilizing JSON Web Tokens (JWT) mapped to specific privileges (`Admin`, `Analyst`, `Viewer`).
- **Financial Records CRUD**: Complete Create, Read, Update, and Delete capabilities for managing transactions. Includes robust soft-deletion logic to prevent accidental data loss.
- **Advanced Filtering & Pagination**: Optimized queries allowing records to be filtered seamlessly by date, category, and type directly from the query strings.
- **High-Performance Aggregations**: Uses native MongoDB `$facet` pipelines to dynamically compute total income, total expenses, net balances, category-wise breakdowns, and monthly trends in a single database query.
- **Strict Input Validation**: Guaranteed type-safety and request validation acting as a strict middleware boundary via `Zod`.
- **Centralized Error Handling**: Safely catches unhandled promises and database transaction errors to return formatted and sanitized outputs.
- **Security Best Practices**: Includes HTTP Header protections (`helmet`), CORS configuration, rate limiting (`express-rate-limit`), and protection against NoSQL Query Injections (`express-mongo-sanitize`).
- **Structured Logging**: Deep diagnostic and application request logging utilizing `Winston`.

## 🛠 Tech Stack
- Node.js & Express.js 5.x
- MongoDB & Mongoose
- JSON Web Token (JWT) & bcrypt
- Zod (Validation), Winston & Morgan (Logging)

## 📦 Local Setup

1. **Prerequisites**
   Ensure you have Node.js and MongoDB installed on your system.

2. **Clone/Navigate to the directory**
   ```bash
   cd "/Users/soham/Desktop/untitled folder"
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Environment Configuration**
   The application looks for a `.env` file in the root directory. You can utilize the existing `.env` or create a new one:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/finance_db
   JWT_SECRET=supersecretjwtkey_change_in_production
   JWT_EXPIRES_IN=7d
   ```

5. **Start the Server**
   ```bash
   # Development mode (with live reload)
   npm run dev

   # Production mode
   npm start
   ```

## 🌐 API Overview

### Authentication (`/api/v1/auth`)
- `POST /register`: Register a new user (`name`, `email`, `password`, `role`).
- `POST /login`: Request an authorization JWT.

### Users Management (`/api/v1/users`) - **Admins Only**
- `GET /`: Retrieve all active users.
- `PUT /:id/role`: Manage account access (Promote / Demote roles).
- `PUT /:id/status`: Change account active status (Deactivate / Reactivate).

### Financial Records (`/api/v1/records`)
- `GET /`: View financial records (`Admin`, `Analyst`). Supports filters: `?category=Food&type=expense` and pagination: `?page=1&limit=10`.
- `POST /`: Submit new financial records (`Admin`).
- `PUT /:id`: Adjust existing financial records (`Admin`).
- `DELETE /:id`: Flag a record as soft-deleted (`Admin`).

### Dashboard (`/api/v1/dashboard`) - **Admins & Analysts**
- `GET /summary`: Returns calculated income, expense, and trends data. Supports date filtering queries: `?startDate=2026-01-01&endDate=2026-12-31`.
