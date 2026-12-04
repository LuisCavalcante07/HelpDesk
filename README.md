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

### Roadmap

- [x] User registration
- [ ] User authentication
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
Controllers
  |
Services
  |
Repositories
  |
PostgreSQL
```

- **Routes:** Define API endpoints.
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

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API and database availability |
| GET | `/categories` | List all ticket categories |
| POST | `/users` | Register a new user |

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

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Compile TypeScript into JavaScript |
| `npm start` | Start the compiled application |
| `npm run typecheck` | Check TypeScript types |

## License

See the LICENSE file for licensing information.