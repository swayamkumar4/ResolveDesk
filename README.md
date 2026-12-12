
# ResolveDesk — IT Incident Management System

ResolveDesk is a full-stack IT incident management application designed to help IT support teams create, track, prioritize, manage, and resolve technical incidents through a centralized platform.

The application provides an interactive analytics dashboard, secure authentication, incident lifecycle management, advanced search and filtering, and a responsive user interface.

## Live Demonstration

| Resource | Link |
|---|---|
| Live Application | [ResolveDesk](https://resolvedesk-theta.vercel.app) |
| Backend API | [Render API](https://resolvedesk-api-02pk.onrender.com) |
| GitHub Repository | [Source Code](https://github.com/swayamkumar4/ResolveDesk) |

### Demo Login Credentials

| Field | Value |
|---|---|
| Email | demo@resolvedesk.com |
| Password | ResolveDeskDemo@2026 |

> The application uses a shared demo account and sample incident data. Please do not enter personal or confidential information. Since the backend is hosted on Render's free tier, the initial request may take longer due to cold starts. If the first request times out, wait for the backend to start and try again.

## Problem Statement

IT support teams frequently handle multiple technical incidents involving hardware, software, networks, servers, and databases. Managing these incidents manually can lead to inefficient tracking, delayed resolution, and difficulty monitoring operational performance.

ResolveDesk addresses these challenges by providing a centralized incident management system with structured incident tracking, prioritization, status management, and dashboard analytics.

## Features and Functionality

### Authentication

- JWT-based user authentication
- Secure password hashing using bcrypt
- Protected frontend routes and backend endpoints
- Login and logout functionality
- Login rate limiting
- Session-based token storage in the browser

### Incident Management

- Create, view, update, and delete incidents
- Incident categorization
- Priority management
- Incident status tracking
- Creation and modification timestamps
- Delete confirmation dialogs
- Client-side and server-side validation

### Dashboard Analytics

- Total incident count
- Open incident count
- In-progress incident count
- Resolved incident count
- Priority distribution using a donut chart
- Category distribution using a bar chart
- Recently created incidents
- Dashboard refresh functionality

### Search and Filtering

- Search incidents by title and description
- Debounced search
- Filter by status, priority, and category
- Ascending and descending sorting
- Server-side pagination
- Configurable page size
- Reset filters functionality

### User Interface

- Responsive desktop and mobile layouts
- Sidebar navigation
- Interactive data visualization
- Loading and empty states
- Toast notifications
- Error handling and retry functionality
- Route-based lazy loading

## Application Screenshots

### Login Page

![Login Page](screenshots/login.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Incident Management

![Incident Management](screenshots/incidents.png)

### Create Incident

![Create Incident](screenshots/create-incident.png)

## Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| Data Visualization | Recharts |
| API Communication | Axios |
| Client-Side Routing | React Router |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| API Testing | Postman |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |
| AI Development Tools | Code0, ChatGPT |

## Application Architecture

ResolveDesk follows a modular client-server architecture with separate frontend, backend, and database layers.

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend - Vercel]
    B <-->|HTTPS REST API and JWT| C[Express Backend - Render]
    C --> D[Routes and Middleware]
    D --> E[Controllers]
    E --> F[Authentication Service]
    E --> G[Incident Service]
    E --> H[Dashboard Service]
    F --> I[(MongoDB Atlas)]
    G --> I
    H --> I
```

### Frontend Layer

The frontend is developed using React.js and Tailwind CSS. It handles user interactions, navigation, form validation, data visualization, authentication state, and communication with backend APIs through Axios.

### Backend Layer

The backend is developed using Node.js and Express.js. It handles API requests, authentication, business logic, input validation, incident operations, dashboard aggregation, and centralized error handling.

The backend follows a modular architecture that separates routes, controllers, services, models, and middleware.

### Database Layer

MongoDB Atlas provides persistent cloud-based data storage. Mongoose is used for schema definition, validation, indexing, and database operations.

### Authentication Flow

1. The user submits login credentials.
2. The backend validates the credentials against the database.
3. The password is verified using bcrypt.
4. A JWT is generated after successful authentication.
5. The frontend stores the token in sessionStorage.
6. Subsequent protected API requests include the JWT in the Authorization header.
7. Authentication middleware validates the token before granting access.
8. Logging out removes the token from browser storage.

## Project Structure

```text
ResolveDesk/
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   └── incidents/
│   │   ├── constants/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
│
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
│
├── screenshots/
│   ├── login.png
│   ├── dashboard.png
│   ├── incidents.png
│   └── create-incident.png
│
├── .gitignore
└── README.md
```

## Database Design

### Incident Model

| Field | Type | Description |
|---|---|---|
| title | String | Incident title |
| description | String | Detailed incident description |
| category | String | Incident category |
| priority | String | Incident severity or priority |
| status | String | Current incident status |
| createdAt | Date | Incident creation timestamp |
| updatedAt | Date | Last modification timestamp |

### Incident Categories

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

### User Model

| Field | Type | Description |
|---|---|---|
| name | String | User name |
| email | String | Unique user email |
| password | String | Hashed password |
| createdAt | Date | Account creation timestamp |
| updatedAt | Date | Last modification timestamp |

## REST API Endpoints

### General

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Check backend availability |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/login | Authenticate user |
| GET | /api/auth/me | Retrieve authenticated user |

### Incident Management

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/incidents | Create a new incident |
| GET | /api/incidents | Retrieve incidents |
| GET | /api/incidents/:id | Retrieve an incident by ID |
| PATCH | /api/incidents/:id | Update an incident |
| DELETE | /api/incidents/:id | Delete an incident |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/dashboard/stats | Retrieve dashboard statistics |

Protected endpoints require a valid JWT in the Authorization header.

```text
Authorization: Bearer <token>
```

### Query Parameters

The incident listing API supports the following query parameters:

| Parameter | Description |
|---|---|
| search | Search incident title and description |
| status | Filter by incident status |
| priority | Filter by priority |
| category | Filter by category |
| page | Current page number |
| limit | Number of records per page |
| sortBy | Field used for sorting |
| sortOrder | Ascending or descending order |

Example:

```text
GET /api/incidents?status=Open&priority=High&page=1&limit=10
```

## Setup and Installation

### Prerequisites

Ensure the following are installed or available:

- Node.js 22
- npm
- Git
- MongoDB Atlas account or local MongoDB instance
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/swayamkumar4/ResolveDesk.git
cd ResolveDesk
```

### Step 2: Install Backend Dependencies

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

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copy the generated value into the JWT_SECRET environment variable.

Configure MongoDB Atlas database access and allow your current IP address if using Atlas.

### Step 3: Create the Demo User

From the server directory, run:

```bash
node src/scripts/seedDemoUser.js
```

This creates or updates the demo user using the configured DEMO_EMAIL and DEMO_PASSWORD environment variables.

### Step 4: Start the Backend

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

Opening this URL should return:

```json
{
  "message": "ResolveDesk API is running"
}
```

### Step 5: Install Frontend Dependencies

Open a separate terminal from the project root.

```bash
cd client
npm ci
```

Create a `.env` file inside the client directory.

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Step 6: Start the Frontend

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

Log in using the demo credentials configured in your local backend environment.

### Production Build

To generate the frontend production build:

```bash
cd client
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

Ensure the backend CORS configuration allows the frontend preview origin if testing API functionality through the preview server.

## Security Implementation

The application incorporates the following security measures:

- JWT-based authentication
- Password hashing using bcrypt
- Protected backend API endpoints
- Protected frontend routes
- Login rate limiting
- Server-side input validation
- MongoDB ObjectId validation
- Restricted CORS configuration
- Environment-based secret management
- MongoDB network access restrictions
- Centralized error handling
- Request body size restrictions
- Generic authentication error messages

Sensitive environment variables are excluded from version control. Example environment files are provided for local configuration.

The published demo credentials are intentionally provided for evaluation purposes and should not be used for production accounts.

## Testing and Validation

The application was manually tested using Postman, browser developer tools, terminal commands, and the deployed application.

| Test Area | Validation Performed |
|---|---|
| Authentication | Valid and invalid login credentials |
| Authorization | Protected API endpoints and frontend routes |
| Incident Creation | Valid inputs and required field validation |
| Incident Retrieval | Retrieve individual and multiple incidents |
| Incident Update | Modify incident details and status |
| Incident Deletion | Confirmation and deletion |
| Search | Search incidents by keywords |
| Filtering | Status, priority, and category filters |
| Sorting | Ascending and descending order |
| Pagination | Page navigation and page size |
| Dashboard | Incident counts and chart updates |
| Error Handling | Invalid IDs, malformed requests, and API failures |
| Responsive Design | Desktop and mobile layouts |
| Production Deployment | Frontend, backend, and database connectivity |

The project was tested incrementally during development, followed by end-to-end manual testing of the deployed application.

## Performance and Maintainability

The following practices were incorporated to improve performance and maintainability:

- Modular backend architecture
- Reusable React components
- Separation of business logic and API controllers
- Centralized API communication using Axios
- Route-based lazy loading
- Debounced search requests
- Server-side filtering and pagination
- Database indexing
- Centralized validation and error handling
- Environment-based configuration
- Incremental Git commits

## AI Development Experience — Code0

Code0, a VS Code AI coding extension provided for the technical assessment, was used as an AI-assisted development tool during a substantial portion of the ResolveDesk development process.

Rather than providing a single prompt to generate the complete application, the project was divided into smaller, manageable development activities.

Structured, task-specific prompts were provided to Code0 with the project context, implementation requirements, target files, technical constraints, and expected functionality.

The generated implementations were reviewed with AI assistance, manually tested, and refined through corrective prompts when required. Completed activities were committed to GitHub incrementally.

### AI-Assisted Development Workflow

```mermaid
flowchart TD
    A[Requirement Analysis] --> B[Task Decomposition]
    B --> C[Structured Prompting]
    C --> D[Code0 Implementation]
    D --> E[Code Review]
    E --> F[Manual Testing]
    F --> G{Requirements Satisfied?}
    G -->|No| H[Corrective Prompting]
    H --> D
    G -->|Yes| I[Git Commit and Push]
    I --> J[Next Development Activity]
```

### Specific Tasks Where Code0 Was Used

#### 1. Backend Setup and Database Integration

Code0 was used to establish the initial Node.js and Express.js backend architecture.

Tasks included:

- Creating the backend folder structure.
- Configuring Express middleware.
- Implementing MongoDB connectivity using Mongoose.
- Setting up environment-based configuration.
- Separating application configuration from server startup.

The generated implementation was reviewed and tested by establishing a successful database connection and starting the backend server.

#### 2. Incident Model and REST API Development

Code0 was used to develop the incident management backend.

Tasks included:

- Creating the Mongoose incident schema.
- Defining categories, priorities, and statuses.
- Implementing CRUD service functions.
- Developing API controllers and routes.
- Adding validation and centralized error handling.

The REST API endpoints were manually tested using Postman, including valid requests, invalid inputs, and missing resources.

#### 3. Dashboard Analytics

Code0 assisted in implementing the dashboard analytics module.

Tasks included:

- Creating MongoDB aggregation queries.
- Calculating total, open, in-progress, and resolved incident counts.
- Grouping incidents by priority and category.
- Retrieving recently created incidents.
- Developing the dashboard statistics API.

The returned statistics were validated against existing incident records and tested after updating incident statuses.

#### 4. React Frontend Development

Code0 was used to develop reusable frontend components and application pages.

Tasks included:

- Creating responsive application layouts.
- Implementing sidebar navigation and routing.
- Developing dashboard cards and charts.
- Building incident management tables.
- Creating incident forms and validation logic.
- Implementing loading states and error messages.

The generated components were reviewed and manually tested through browser interactions and responsive layout checks.

#### 5. Search, Filtering, Sorting, and Pagination

Code0 assisted in developing advanced incident listing functionality.

Tasks included:

- Implementing debounced search.
- Creating status, priority, and category filters.
- Developing sorting controls.
- Implementing pagination components.
- Integrating frontend controls with backend query parameters.

The implementation was refined through corrective prompting and manual code changes, followed by functional testing.

### Prompting Methodology

The prompts generally followed this structure:

1. Objective of the development activity.
2. Existing project context.
3. Target files and modules.
4. Functional and technical requirements.
5. Implementation constraints.
6. Expected output and behavior.

### Representative Prompt Example

The following is a representative example of the task-specific prompting approach used during development.

```text
Implement the incident service module for ResolveDesk using
Node.js, Express.js, and Mongoose.

Target file:
server/src/modules/incidents/incident.service.js

Requirements:
- Implement create, retrieve, update, and delete operations.
- Validate MongoDB ObjectIds.
- Support search, filtering, sorting, and pagination.
- Handle invalid inputs and missing incidents.
- Reuse the existing Incident model.
- Maintain a clean and modular architecture.
- Avoid modifying unrelated files.

Provide the implementation and explain the changes made.
```

### Challenges and Problem-Solving

Several challenges were encountered during development:

| Challenge | Resolution |
|---|---|
| MongoDB Atlas connection issues | Updated database network access configuration and verified connectivity |
| API validation and error handling | Implemented centralized error handling and input validation |
| Frontend API integration | Configured a centralized Axios instance and consistent response handling |
| Search and pagination state management | Refined request handling, debouncing, and pagination logic |
| Frontend bundle size | Introduced route-based lazy loading |
| Production CORS configuration | Configured the deployed frontend origin in the backend environment |
| Code0 usage allowance exhaustion | Continued the remaining implementation manually with ChatGPT assistance |

### Role of Other AI Assistance

ChatGPT was used for project planning, prompt preparation, technical guidance, code review, debugging assistance, and deployment guidance.

After the allocated Code0 usage allowance was exhausted, the remaining implementation was completed through manual code integration with ChatGPT assistance.

### Learning Outcomes

The AI-assisted development process provided practical experience in:

- Requirement analysis and task decomposition
- Structured and context-aware prompting
- Iterative and corrective prompting
- Reviewing AI-generated code
- Debugging and problem-solving
- REST API testing
- Frontend and backend integration
- Version control
- Cloud deployment
- Technical documentation

The development process emphasized human supervision, validation, and understanding the generated implementation rather than relying solely on automated code generation.

## Cloud Deployment

ResolveDesk is deployed using separate cloud platforms for the frontend, backend, and database.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

### Deployment Architecture

```mermaid
flowchart LR
    A[GitHub Repository] --> B[Vercel Frontend]
    A --> C[Render Backend]
    D[User Browser] --> B
    B <-->|HTTPS REST API| C
    C <-->|Mongoose| E[(MongoDB Atlas)]
```

The frontend and backend are connected to the GitHub repository for deployment.

Production configuration is managed through environment variables on the respective hosting platforms.

## Current Limitations

- The application uses a shared demo account and shared incident data.
- Individual user workspaces and role-based access control are not implemented.
- Logging out removes the browser token but does not revoke previously issued JWTs on the server.
- Render's free-tier hosting may introduce cold-start delays.
- Testing is primarily manual rather than based on an automated test suite.

## Future Enhancements

- Individual user registration and account management
- Role-based access control
- Incident assignment to support engineers
- Service Level Agreement (SLA) tracking
- Incident escalation workflows
- Email notifications
- Incident activity history and audit logs
- Advanced reporting and analytics
- Automated unit and integration testing

## Author

**Swayam Kumar Patro**

B.Tech in Computer Science and Engineering (AI/ML)

- GitHub: https://github.com/swayamkumar4
- LinkedIn: https://www.linkedin.com/in/swayam-kumar-patro-509bb7275/


