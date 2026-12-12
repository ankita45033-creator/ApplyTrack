 ApplyTrack — Job Application Tracker

ApplyTrack is a MERN-stack job application tracker for students and job seekers. It provides a dashboard for recording applications, tracking their status, and reviewing job-search progress.

> **Project status:** This is a local-development/assessment project. Authentication and user-specific data access are not implemented. Do not expose the current API publicly with real personal data.

## Features

- Create, view, edit, and delete job application records.
- Search application records by company name or job title.
- Filter records by application status.
- View dashboard totals for all applications, applied applications, interviews, and offers.
- Validate required company and job-title fields in the form and API.
- Validate job-link format in the browser form.
- Display a loading message while application records are being fetched.
- Display an error message if the backend request fails.
- Store application records in MongoDB through Mongoose.

## Technology

### Frontend
- React
- Vite
- JavaScript
- Axios
- Lucide React
- CSS

### Backend
- Node.js
- Express
- Mongoose

### Database
- MongoDB. Configure `MONGO_URI` with a MongoDB connection string, such as a MongoDB Atlas URI.

## Architecture

The project separates the React frontend from the Express API:

1. The React application loads and displays application data.
2. `applicationApi.js` sends Axios requests to the Express API.
3. Express routes connect HTTP methods and paths to validation middleware and controller functions.
4. Controllers use the Mongoose `Application` model to read and write MongoDB documents.
5. The frontend updates its view after creating, editing, or deleting a record.

### Frontend components

- **`Sidebar`** — Displays the dashboard navigation.
- **`DashboardHeader`** — Displays the welcome area and Add Application action.
- **`StatCard`** — Displays one dashboard statistic.
- **`ApplicationFilters`** — Provides company/title search and status filtering.
- **`ApplicationTable`** — Displays application records and edit/delete actions.
- **`ApplicationModal`** — Provides the add/edit form.

`App.jsx` coordinates the application list, loading and error state, filters, modal state, API calls, and dashboard statistics.

### Backend organization

- **`routes/applicationRoutes.js`** — Defines the application API endpoints and middleware order.
- **`controllers/applicationController.js`** — Implements the CRUD database operations.
- **`middleware/validateApplication.js`** — Validates application fields and rejects unknown fields.
- **`middleware/validateObjectId.js`** — Checks application IDs before database lookup.
- **`middleware/asyncHandler.js`** — Forwards rejected asynchronous controller operations to error handling.
- **`middleware/errorHandler.js`** — Returns consistent API error responses.
- **`utils/AppError.js`** — Represents application errors with an HTTP status code.
- **`models/Application.js`** — Defines the MongoDB document fields and Mongoose validation.

### Project structure

```text
ApplyTrack/
├── backend/
│   ├── controllers/
│   │   └── applicationController.js
│   ├── middleware/
│   │   ├── asyncHandler.js
│   │   ├── errorHandler.js
│   │   ├── validateApplication.js
│   │   └── validateObjectId.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── utils/
│   │   └── AppError.js
│   ├── .env                 # Local configuration; do not commit secrets
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplicationFilters.jsx
│   │   │   ├── ApplicationModal.jsx
│   │   │   ├── ApplicationTable.jsx
│   │   │   ├── DashboardHeader.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── StatCard.jsx
│   │   ├── services/
│   │   │   └── applicationApi.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
## Requirements

- Node.js and npm
- MongoDB Atlas account or another MongoDB database
- Visual Studio Code or another code editor

## Installation and Setup

### 1. Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Keep your database credentials private. Never upload `.env` to GitHub.

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 2. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

`http://localhost:5173`

The frontend communicates with:

`http://localhost:5000/api/applications`

## REST API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| POST | / | Create an application |
| GET | / | Retrieve all applications |
| GET | /:id | Retrieve one application |
| PATCH | /:id | Update an application |
| DELETE | /:id | Delete an application |

## Testing

The following workflows were manually tested:

- Creating applications.
- Viewing saved applications.
- Updating application details.
- Deleting applications.
- Searching by company name and job title.
- Filtering by application status.
- Required-field validation.
- Invalid job-link validation in the browser.
- Displaying an error when the backend is unavailable.
- Restoring application records after restarting the backend.

These are manual test results, not automated test-suite results.

## Code0 AI-Assisted Development Experience

Code0 was used as a development assistant during implementation and review.

### Activity 1: Backend CRUD Implementation

Code0 assisted with implementing REST API routes, controllers, validation middleware, asynchronous error handling, and centralized error handling.

The developer independently reviewed and manually tested the CRUD endpoints.

### Activity 2: Frontend Code Review

Code0 reviewed the React component architecture, Axios communication, and frontend workflows. It identified possible improvements related to search, error visibility, form submission, and accessibility.

### Activity 3: Backend Security Review

Code0 reviewed backend routes, controllers, validation, and error handling. It identified security limitations involving authentication, user ownership, CORS configuration, and input validation.

The findings were reviewed to understand improvements needed before deployment.

### Independent Verification

The developer manually tested application creation, reading, updating, deletion, search, filters, form validation, and backend error handling.

## Known Limitations

- Authentication and user-specific access are not implemented.
- CORS currently accepts requests from any origin.
- The frontend API URL is configured for local development.
- Pagination is not implemented.
- Backend job-link URL validation is not implemented.
- Some navigation and notification controls are placeholders.
- Automated tests are not configured.

The application should remain in a trusted local development environment until appropriate authentication and authorization protections are implemented.

## Future Improvements

- Add user registration and login.
- Introduce user-specific application records.
- Improve dashboard analytics.
- Add application reminders.
- Implement pagination.
- Improve accessibility.
- Add automated tests.

## Screenshots

### 1. Dashboard
![ApplyTrack Dashboard](screenshots/dashboard.png)

### 2. Add Application Form
![Add Application Form](screenshots/add-application.png)

### 3. Applications Table
![Applications Table](screenshots/applications-table.png)

### 4. Search and Filter
![Search and Filter](screenshots/search-filter.png)

## Conclusion

ApplyTrack demonstrates a full-stack MERN application with React, Express, MongoDB, REST API integration, CRUD functionality, search, filtering, form validation, and error handling.

The project provided practical experience in frontend development, backend development, database integration, testing, and AI-assisted software development.