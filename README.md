
# ResolveDesk — IT Incident Management System

ResolveDesk is a full-stack IT incident management application designed to help IT support teams create, track, manage, and resolve technical incidents through a centralized dashboard.

## Live Demo

- **Frontend:** https://resolvedesk-theta.vercel.app
- **Backend API:** https://resolvedesk-api-02pk.onrender.com

### Demo Credentials

| Field | Value |
|---|---|
| Email | demo@resolvedesk.com |
| Password | ResolveDeskDemo@2026 |

> The application uses a shared demo account and sample data. Please do not enter personal or confidential information. The backend is hosted on Render's free tier, so the initial request may take longer due to cold starts.

## Features

- JWT-based authentication and protected routes
- Interactive incident analytics dashboard
- Create, view, update, and delete incidents
- Incident categorization and priority management
- Incident status tracking
- Real-time search with debouncing
- Filtering by status, priority, and category
- Sorting and server-side pagination
- Responsive desktop and mobile interface
- Form validation and error handling
- Toast notifications and confirmation dialogs
- Route-based lazy loading
- RESTful API architecture

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Data Visualization | Recharts |
| API Communication | Axios |
| Routing | React Router |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |
| API Testing | Postman |

## System Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend - Vercel]
    B <-->|HTTPS REST API and JWT| C[Express Backend - Render]
    C <--> D[Authentication Middleware]
    C <--> E[Incident and Dashboard Services]
    D <--> F[(MongoDB Atlas)]
    E <--> F
```

## Project Structure

```text
ResolveDesk/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── .env.example
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   └── incidents/
│   │   ├── scripts/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── README.md
```

## Incident Management

### Categories

- Hardware
- Software
- Network
- Server
- Database
- Other

### Priority Levels

- Low
- Medium
- High
- Critical

### Incident Statuses

- Open
- In Progress
- Resolved

## REST API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/login | Authenticate user |
| GET | /api/auth/me | Retrieve authenticated user |

### Incidents

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/incidents | Create an incident |
| GET | /api/incidents | Retrieve incidents |
| GET | /api/incidents/:id | Retrieve an incident by ID |
| PATCH | /api/incidents/:id | Update an incident |
| DELETE | /api/incidents/:id | Delete an incident |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/dashboard/stats | Retrieve incident statistics |

Protected endpoints require a valid JWT in the Authorization header.

```text
Authorization: Bearer <token>
```

### Query Parameters

The incident listing API supports:

| Parameter | Description |
|---|---|
| search | Search incident title and description |
| status | Filter by incident status |
| priority | Filter by priority |
| category | Filter by category |
| page | Page number |
| limit | Number of records per page |
| sortBy | Sorting field |
| sortOrder | Ascending or descending order |

## Local Installation

### Prerequisites

- Node.js 22
- npm
- Git
- MongoDB Atlas account or MongoDB instance

### 1. Clone the repository

```bash
git clone https://github.com/swayamkumar4/ResolveDesk.git
cd ResolveDesk
```

### 2. Backend setup

```bash
cd server
npm ci
```

Create a `.env` file inside the server directory using `.env.example` as a reference.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
NODE_ENV=development
JWT_SECRET=your_secure_random_secret
DEMO_EMAIL=demo@resolvedesk.com
DEMO_PASSWORD=your_demo_password
TRUST_PROXY=0
```

Generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Create the demo user:

```bash
node src/scripts/seedDemoUser.js
```

Start the backend:

```bash
npm run dev
```

The backend runs at http://localhost:5000.

### 3. Frontend setup

Open another terminal from the project root:

```bash
cd client
npm ci
```

Create a `.env` file inside the client directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at http://localhost:5173.

## Security

- Password hashing using bcrypt
- JWT-based API authentication
- Login rate limiting
- Protected frontend routes
- Server-side input validation
- Restricted CORS configuration
- Environment-based secret management
- MongoDB network access restrictions
- Centralized error handling

## Testing

The application was manually tested using Postman, browser developer tools, and the deployed application.

Testing covered:

- REST API operations
- Authentication and protected routes
- Incident CRUD operations
- Search, filtering, sorting, and pagination
- Dashboard statistics
- Form validation and error handling
- Responsive layouts
- Production deployment and connectivity

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

Both frontend and backend are connected to the GitHub repository for deployment.

## Current Limitations

- Shared demo account and shared incident data
- No role-based access control or individual user workspaces
- Free-tier backend cold starts may delay initial requests
- Manual testing rather than an automated test suite

## Future Enhancements

- Role-based access control
- Individual user accounts
- Incident assignment to support engineers
- SLA tracking and escalation
- Email notifications
- Incident activity history
- Automated testing

## Author

**Swayam Kumar Patro**

- GitHub: https://github.com/swayamkumar4
- LinkedIn: https://www.linkedin.com/in/swayam-kumar-patro-509bb7275/

