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
- Basic error handling

### Roadmap

- [ ] User registration and authentication
- [ ] Role-based access control
- [ ] Ticket creation and management
- [ ] Ticket assignment
- [ ] Priority and status management
- [ ] Ticket comments
- [ ] Dashboard
- [ ] Responsive web interface
- [ ] Automated tests
- [ ] API documentation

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

## Project Structure

```text
helpdesk/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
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
| GET | /health | Check API and database availability |
| GET | /categories | List all ticket categories |

### Example Response — GET /health

```json
{
    "status": "ok",
    "message": "HelpDesk API is running",
    "database": "connected"
}
```

## Available Scripts

| Command | Description |
|---|---|
| npm run dev | Start the development server |
| npm run build | Compile TypeScript into JavaScript |
| npm start | Start the compiled application |
| npm run typecheck | Check TypeScript types |

## License

See the LICENSE file for licensing information.