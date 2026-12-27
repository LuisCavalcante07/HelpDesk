# HelpDesk

An IT support ticket management system designed to centralize technical support requests and streamline communication between employees and IT teams.

## Project Status

Currently under development.

## Tech Stack

### Backend

- TypeScript
- Node.js
- Express.js
- PostgreSQL
- node-postgres (pg)
- Zod
- bcrypt
- JSON Web Token (JWT)
- jsonwebtoken

### Infrastructure and Tools

- Docker
- Docker Compose
- Git and GitHub
- Postman

### Planned Frontend

- React
- Vite
- Tailwind CSS

## Features

### Implemented

- REST API with layered architecture
- PostgreSQL database integration
- Database schema and initial seed data
- Database connection health check
- Ticket category listing
- Environment-based configuration
- User registration
- Request validation with Zod
- Secure password hashing with bcrypt
- Duplicate email prevention
- Custom application error handling
- User authentication using email and password
- JWT-based authentication with HS256
- Secure password verification with bcrypt
- Bearer token authentication middleware
- Token signature, expiration and payload validation
- Authenticated user profile retrieval

### Roadmap

- [x] User registration
- [x] User authentication
- [ ] Role-based access control
- [ ] Ticket creation and management
- [ ] Ticket assignment
- [ ] Priority and status management
- [ ] Ticket comments
- [ ] Dashboard
- [ ] Responsive web interface
- [ ] Automated tests
- [ ] Interactive API documentation (Swagger)

## Architecture

The backend follows a layered architecture to separate responsibilities and improve maintainability.

```text
Client
  |
Routes
  |
Middlewares (when required)
  |
Controllers
  |
Services
  |
Repositories
  |
PostgreSQL
```

- **Routes:** Define API endpoints.
- **Middlewares:** Process requests before they reach controllers, including authentication and token validation.
- **Controllers:** Handle HTTP requests and responses.
- **Services:** Handle business logic.
- **Repositories:** Perform database operations.
- **Schemas:** Define and validate incoming request data.
- **Types:** Define application entities and data transfer objects.
- **Utils:** Provide reusable application utilities.

## Project Structure

```text
helpdesk/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
├── database/
│   ├── schema.sql
│   └── seed.sql
├── .env.example
├── .gitignore
├── compose.yaml
├── LICENSE
└── README.md
```

## Database

The PostgreSQL database consists of four main entities:

| Entity | Description |
|---|---|
| Users | Employees, technicians and administrators |
| Categories | Technical support categories |
| Tickets | Support requests |
| Comments | Messages associated with tickets |

## Getting Started

### Prerequisites

- Node.js
- npm
- Docker
- Docker Compose
- Git

### 1. Clone the repository

Clone this repository and navigate to the project root.

### 2. Configure environment variables

Create a `.env` file in the project root and another inside the `backend` directory using their respective `.env.example` files.

Ensure that the database credentials match in both files.

Configure the JWT authentication variables in the backend `.env` file:

| Variable | Description |
|---|---|
| `JWT_SECRET` | Secret key used to sign and verify access tokens |
| `JWT_EXPIRES_IN` | Access token lifetime in seconds |

Generate a cryptographically secure JWT secret using the following command:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated value into the `JWT_SECRET` environment variable.

The default recommended token lifetime for this project is 3600 seconds (one hour).

```dotenv
JWT_SECRET=your_generated_secret
JWT_EXPIRES_IN=3600
```

Never commit real environment files, credentials or JWT secrets to version control.

### 3. Start PostgreSQL

From the project root, run:

```bash
docker compose up -d
```

The database schema and initial seed data are automatically initialized when a new database volume is created.

### 4. Install backend dependencies

```bash
cd backend
npm ci
```

### 5. Start the development server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

## Authentication

The API uses JSON Web Tokens (JWT) for authentication.

Users authenticate by providing their email address and password through the login endpoint. Upon successful authentication, the API returns a signed access token and the user's public profile.

Access tokens are signed using the HS256 algorithm and contain the following claims:

| Claim | Description |
|---|---|
| `sub` | Unique identifier of the authenticated user |
| `iat` | Token issuance time |
| `exp` | Token expiration time |

To access protected endpoints, include the access token in the Authorization header:

```http
Authorization: Bearer <access_token>
```

The authentication middleware validates the authorization header, token signature, expiration and required payload claims before allowing the request to proceed.

Expired, malformed or invalid tokens are rejected with a `401 Unauthorized` response.

Passwords and password hashes are never included in authentication responses or JWT payloads.

## API Endpoints

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/health` | No | Check API and database availability |
| GET | `/categories` | No | List all ticket categories |
| POST | `/users` | No | Register a new user |
| POST | `/auth/login` | No | Authenticate a user and issue an access token |
| GET | `/auth/me` | Required | Retrieve the authenticated user's profile |

### GET /health

Checks whether the API is running and the database connection is available.

**Success Response — 200 OK**

```json
{
    "status": "ok",
    "message": "HelpDesk API is running",
    "database": "connected"
}
```

**Error Responses**

| Status | Description |
|---|---|
| 503 Service Unavailable | Database connection failed |

### GET /categories

Returns all available ticket categories, ordered alphabetically by name.

**Success Response — 200 OK**

Example response (partial):

```json
[
    {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "name": "ACCESS",
        "description": "Access and permissions issues",
        "created_at": "2026-12-03T16:28:55.475Z"
    },
    {
        "id": "550e8400-e29b-41d4-a716-446655440001",
        "name": "HARDWARE",
        "description": "Physical equipment issues",
        "created_at": "2026-12-03T16:28:55.475Z"
    }
]
```

**Error Responses**

| Status | Description |
|---|---|
| 500 Internal Server Error | Failed to retrieve categories |

### POST /users

Registers a new user. All new users are automatically assigned the `EMPLOYEE` role.

Passwords are hashed using bcrypt and never returned in API responses.

**Request Body**

```json
{
    "name": "John Smith",
    "email": "john@example.com",
    "password": "example123"
}
```

**Validation Rules**

| Field | Requirements |
|---|---|
| name | Between 3 and 100 characters |
| email | Valid email address, up to 255 characters |
| password | At least 8 characters and no more than 72 bytes |

Names and email addresses are trimmed, and email addresses are converted to lowercase before registration.

**Success Response — 201 Created**

```json
{
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "name": "John Smith",
    "email": "john@example.com",
    "role": "EMPLOYEE",
    "created_at": "2026-12-04T15:20:28.430Z"
}
```

**Error Responses**

| Status | Description |
|---|---|
| 400 Bad Request | Invalid input data |
| 409 Conflict | Email already registered |
| 500 Internal Server Error | Unexpected server error |

### POST /auth/login

Authenticates an existing user using their email address and password.

The provided password is verified against the stored password hash using bcrypt. Upon successful authentication, the API returns a signed JWT access token and the user's public profile.

**Request Body**

```json
{
    "email": "john@example.com",
    "password": "example123"
}
```

**Validation Rules**

| Field | Requirements |
|---|---|
| email | Valid email address, up to 255 characters |
| password | Non-empty string, no more than 72 bytes |

Email addresses are trimmed and converted to lowercase before authentication.

**Success Response — 200 OK**

```json
{
    "token": "<access_token>",
    "user": {
        "id": "550e8400-e29b-41d4-a716-446655440002",
        "name": "John Smith",
        "email": "john@example.com",
        "role": "EMPLOYEE",
        "created_at": "2026-12-04T15:20:28.430Z"
    }
}
```

The access token lifetime is determined by the `JWT_EXPIRES_IN` environment variable.

**Error Responses**

| Status | Description |
|---|---|
| 400 Bad Request | Invalid input data |
| 401 Unauthorized | Invalid credentials |
| 500 Internal Server Error | Failed to authenticate user |

The same invalid credentials response is returned for incorrect passwords and unregistered email addresses to avoid directly revealing whether an account exists.

### GET /auth/me

Returns the public profile of the currently authenticated user.

The user's identity is obtained from the validated JWT access token, and the current profile is retrieved from the database.

**Authentication Required**

```http
Authorization: Bearer <access_token>
```

**Success Response — 200 OK**

```json
{
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "name": "John Smith",
    "email": "john@example.com",
    "role": "EMPLOYEE",
    "created_at": "2026-12-04T15:20:28.430Z"
}
```

**Error Responses**

| Status | Description |
|---|---|
| 401 Unauthorized | Authentication required |
| 401 Unauthorized | Invalid authorization header |
| 401 Unauthorized | Invalid or expired token |
| 401 Unauthorized | Invalid token payload |
| 401 Unauthorized | User not found |
| 500 Internal Server Error | Failed to retrieve user |

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Compile TypeScript into JavaScript |
| `npm start` | Start the compiled application |
| `npm run typecheck` | Check TypeScript types |

## License

See the LICENSE file for licensing information.