# Military Asset Management System

## Overview

Military Asset Management System is a web application for tracking military assets such as weapons, vehicles and ammunition across multiple military bases.

The system provides:

- JWT-based authentication
- Role-based access control
- Base-level access restrictions
- Purchase management
- Cross-base transfer management
- Assignment management
- Expenditure management
- Audit logging for transfers
- Dynamic inventory dashboard
- PostgreSQL database storage

## Technology Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React
- Recharts

### Backend
- Node.js
- Express
- JavaScript
- JWT
- Bcrypt
- PostgreSQL
- pg

### Tools
- VS Code
- PostgreSQL
- Postman
- Git

## Project Structure

```text
Military-Asset-Management/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── schema.sql
└── README.md
```

## Database

Create a PostgreSQL database named:

```text
kristallball_db
```

Then execute `schema.sql`.

The main entities are:

- bases
- users
- equipment_types
- purchases
- transfers
- assignments
- expenditures
- audit_logs

## Roles

| Role | Access |
|---|---|
| ADMIN | Administrative access across bases |
| BASE_COMMANDER | Access scoped to assigned base |
| LOGISTICS_OFFICER | Purchases and transfers |

## Business Calculations

```text
Net Movement = Purchases + Transfers In - Transfers Out

Closing Balance =
Opening Balance + Net Movement - Assigned - Expended
```

The current implementation uses an opening balance of `0` because the implemented database schema does not contain a separate opening-balance table or field.

## Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=kristallball_db
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
JWT_SECRET=YOUR_SECRET_KEY
```

Start the backend:

```bash
npm run dev
```

The API runs on:

```text
http://localhost:5000
```

Health check:

```text
GET http://localhost:5000/api/health
```

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite normally provides a local URL similar to:

```text
http://localhost:5173
```

## Authentication

Login endpoint:

```text
POST /api/auth/login
```

Example:

```json
{
  "username": "admin_user",
  "password": "AdminPass123!"
}
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/login` | Login |
| GET | `/api/health` | Health/database check |
| POST | `/api/purchases` | Create purchase |
| GET | `/api/purchases` | List purchases |
| POST | `/api/transfers` | Create transfer |
| GET | `/api/transfers` | List transfers |
| POST | `/api/assignments` | Create assignment |
| GET | `/api/assignments` | List assignments |
| POST | `/api/expenditures` | Create expenditure |
| GET | `/api/expenditures` | List expenditures |
| GET | `/api/dashboard` | Dashboard calculations |

Dashboard filters:

```text
GET /api/dashboard?baseId=1
GET /api/dashboard?baseId=1&equipmentTypeId=1
```

## Sample Accounts

```text
Admin
Username: admin_user
Password: AdminPass123!

Base Commander
Username: commander_alpha
Password: CommandPass123!

Logistics Officer
Username: logistics_officer
Password: LogisticsPass123!
```

These are development/demo credentials. Do not use these passwords for a public production deployment.

## Frontend Features Currently Implemented

- Login page
- JWT token storage
- Protected routes
- Logout
- Dashboard
- Base filter
- Equipment type filter
- Opening Balance card
- Net Movement card
- Assigned card
- Expended card
- Closing Balance
- Movement Summary
- Net Movement detail modal

## Security

The backend uses:

- JWT authentication
- Bcrypt password hashing
- Role-based authorization middleware
- Base-level access enforcement
- Helmet
- CORS

The `.env` file is excluded from Git using `.gitignore`.

## Testing

Recommended test sequence:

1. Check `/api/health`.
2. Login as Admin.
3. Test purchases.
4. Test transfers.
5. Test assignments.
6. Test expenditures.
7. Open the dashboard.
8. Test base and equipment filters.
9. Login using different roles to demonstrate RBAC.

## Submission

Submit:

1. Source code ZIP
2. `schema.sql`
3. `README.md`
4. Documentation PDF
5. 3–5 minute demonstration video
6. Live frontend and backend links, if deployed

Do not include:

```text
node_modules/
.env
```

## Demo Video Flow

1. Introduce the project.
2. Show login and roles.
3. Demonstrate dashboard.
4. Show Net Movement details.
5. Demonstrate purchases and transfers.
6. Demonstrate assignments and expenditures.
7. Explain PostgreSQL, JWT and RBAC.
8. Show role-based access behavior.

## Note

The application is currently configured for local development. Deployment links should only be added after the frontend and backend have been deployed and verified.
