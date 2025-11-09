# Task Tracker - Employee Task Management System

A full-stack application for managing employee tasks with team collaboration features. Built with Node.js/Express backend, MongoDB database, and React frontend.

## 🖼️ Project Preview

Here’s how the **Employee Task Tracker** looks in action:

### 🔹 Dashboard Overview
![Dashboard Preview](./preview.png)
_The dashboard displays all tasks with filtering, sorting, and search options._

### 🔹 Task Management Interface
![Task Management Preview](./preview1.png)
_Users can add, edit, delete, and track task progress using intuitive cards and status labels._

## Features

- **User Authentication**: Secure signup and login system with JWT tokens
- **Task Management**: Create, read, update, and delete tasks
- **Task Details**: Track title, description, assignee, status, and due dates
- **Status Management**: Tasks can be marked as Pending, In Progress, or Completed
- **Filtering**: Filter tasks by status
- **Sorting**: Sort tasks by due date or creation date
- **Search**: Search tasks by title or assignee name
- **User-Specific Tasks**: Each user can only view and manage their own tasks
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18, Context API for state management
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Encryption**: bcryptjs
- **HTTP Client**: Axios (frontend), Fetch API (backend)

## Project Structure

\`\`\`
task-tracker/
├── models/
│   ├── User.js              # User schema
│   └── Task.js              # Task schema
├── routes/
│   ├── auth.js              # Authentication endpoints
│   └── tasks.js             # Task CRUD endpoints
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── package.json             # Backend dependencies
├── server.js                # Express server entry point
│
└── frontend/
    ├── public/
    │   └── index.html       # HTML entry point
    ├── src/
    │   ├── components/
    │   │   ├── Auth/
    │   │   │   ├── AuthPage.jsx       # Auth page container
    │   │   │   ├── LoginForm.jsx      # Login form component
    │   │   │   ├── SignupForm.jsx     # Signup form component
    │   │   │   ├── AuthForm.css       # Auth styles
    │   │   │   └── AuthPage.css       # Auth page styles
    │   │   ├── Tasks/
    │   │   │   ├── TaskForm.jsx       # Create/Edit task form
    │   │   │   ├── TaskList.jsx       # Task list container
    │   │   │   ├── TaskCard.jsx       # Individual task card
    │   │   │   ├── TaskFilters.jsx    # Filter and search component
    │   │   │   ├── TaskForm.css       # Task form styles
    │   │   │   ├── TaskList.css       # Task list styles
    │   │   │   ├── TaskCard.css       # Task card styles
    │   │   │   └── TaskFilters.css    # Filter styles
    │   │   └── Dashboard/
    │   │       ├── Dashboard.jsx      # Main dashboard component
    │   │       └── Dashboard.css      # Dashboard styles
    │   ├── context/
    │   │   ├── AuthContext.jsx        # Auth state management
    │   │   └── TaskContext.jsx        # Task state management
    │   ├── App.jsx                    # Main app component
    │   ├── index.jsx                  # React entry point
    │   └── App.css                    # Global styles
    └── package.json         # Frontend dependencies
\`\`\`

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Step 1: Database Setup

#### Option A: MongoDB Atlas (Cloud - Recommended)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create a database user and note your username and password
4. Add your IP address to the network whitelist (or use `0.0.0.0/0` for development)
5. Get your connection string from "Connect" → "Connect your application"
6. Copy the connection string (format: `mongodb+srv://username:password@cluster.mongodb.net/database`)

#### Option B: Local MongoDB

1. Install MongoDB on your system
2. Start MongoDB service:
   \`\`\`bash
   mongod
   \`\`\`
3. Use connection string: `mongodb://localhost:27017/task-tracker`

### Step 2: Backend Setup

1. **Install dependencies** (from project root):
   \`\`\`bash
   npm install
   \`\`\`

2. **Create .env file** in the root directory:
   \`\`\`env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string_here
   JWT_SECRET=your_random_secret_key_here
   NODE_ENV=development
   \`\`\`
   
   **Note**: 
   - Replace `your_mongodb_connection_string_here` with your MongoDB connection string from Step 1
   - Replace `your_random_secret_key_here` with a random string for JWT token security
   - For MongoDB Atlas, ensure your password is URL-encoded (e.g., `@` becomes `%40`)

3. **Start the backend server**:
   \`\`\`bash
   npm start
   \`\`\`
   
   The backend server will run on `http://localhost:5000`

### Step 3: Frontend Setup

1. **Navigate to frontend directory**:
   \`\`\`bash
   cd frontend
   \`\`\`

2. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

3. **Start the frontend**:
   \`\`\`bash
   npm start
   \`\`\`
   
   The frontend will automatically open at `http://localhost:3000`

### Running the Application

1. Ensure MongoDB is running (local) or accessible (Atlas)
2. Start the backend server (from root directory): `npm start`
3. Start the frontend (from frontend directory): `npm start`
4. Open browser to `http://localhost:3000`
5. Sign up or login to start using the application

## API Endpoints

### Base URL
\`\`\`
http://localhost:5000/api
\`\`\`

### Authentication Endpoints

| Endpoint | Method | Purpose | Authentication Required |
|----------|--------|---------|------------------------|
| `/api/auth/signup` | POST | Create a new user account | No |
| `/api/auth/login` | POST | Authenticate user and get JWT token | No |

**Request Body (Signup)**:
\`\`\`json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
\`\`\`

**Request Body (Login)**:
\`\`\`json
{
  "email": "john@example.com",
  "password": "password123"
}
\`\`\`

### Task Endpoints

**Note**: All task endpoints require authentication. Include JWT token in the Authorization header:
\`\`\`
Authorization: Bearer <your_jwt_token>
\`\`\`

| Endpoint | Method | Purpose | Query Parameters |
|----------|--------|---------|------------------|
| `/api/tasks` | GET | Get all tasks for the authenticated user | `status` (filter), `search` (search), `sortBy` (sort) |
| `/api/tasks/:id` | GET | Get a single task by ID | None |
| `/api/tasks` | POST | Create a new task | None |
| `/api/tasks/:id` | PUT | Update an existing task | None |
| `/api/tasks/:id` | DELETE | Delete a task | None |

**Request Body (Create/Update Task)**:
\`\`\`json
{
  "title": "Complete project report",
  "description": "Finish the quarterly report",
  "assignedTo": "john@example.com",
  "status": "Pending",
  "dueDate": "2024-12-31"
}
\`\`\`

**Query Parameters**:
- `status`: Filter tasks by status (`Pending`, `In Progress`, `Completed`)
- `search`: Search tasks by title or assignee name
- `sortBy`: Sort tasks (`dueDate` to sort by due date)

**Example Requests**:
\`\`\`bash
# Get all pending tasks sorted by due date
GET /api/tasks?status=Pending&sortBy=dueDate

# Search tasks by title or assignee
GET /api/tasks?search=project

# Get all tasks
GET /api/tasks
\`\`\`

## Features Implemented

### Core Requirements ✓
- [x] CRUD operations for tasks
- [x] Task properties: title, description, assignedTo, status, dueDate
- [x] Filter tasks by status
- [x] Sort tasks by due date

### Bonus Features ✓
- [x] Search tasks by title or assignee
- [x] State management with React Context API
- [x] User authentication (login/signup)
- [x] User-specific task management
- [x] Input validation on frontend and backend
- [x] Error handling
- [x] Responsive UI design

## Usage Guide

### First Time Setup

1. Start with the signup page
2. Enter your name, email, and password (min 6 characters)
3. You'll be redirected to the dashboard

### Creating a Task

1. Fill in the task form on the left side
2. Enter title, description, assignee, status, and due date
3. Click "Create Task"

### Managing Tasks

- **View**: Tasks appear as cards in the main area
- **Edit**: Click "Edit" on a task card to modify it
- **Delete**: Click "Delete" to remove a task (confirmation required)
- **Filter**: Use the filter bar to filter by status or search
- **Sort**: Sort tasks by due date or creation date

### Logging Out

Click the "Logout" button in the top right corner

## Testing the Application

### Test Credentials
You can create test credentials during signup or use these examples:
- **Email**: test@example.com
- **Password**: test123456

### Test Scenarios

1. **Create multiple tasks** with different statuses
2. **Filter tasks** by status to verify filtering works
3. **Sort tasks** by due date
4. **Search tasks** by title or assignee name
5. **Edit tasks** to change status or details
6. **Delete tasks** and verify removal
7. **Logout and login** to verify persistence

## Error Handling

The application handles various error scenarios:
- Invalid email or password during login
- Duplicate email during signup
- Required field validation
- Invalid token or expired session
- Server errors with descriptive messages

## Security Features

- Passwords are hashed using bcryptjs before storage
- JWT tokens for secure authentication
- Token validation on all protected routes
- User-specific data isolation (users can only access their own tasks)
- Input validation and sanitization

## Performance Considerations

- Efficient MongoDB queries with proper filtering
- Frontend state management to minimize API calls
- Responsive design for mobile and desktop
- Lazy loading of tasks
- Optimized component re-renders

## Troubleshooting

### Backend Connection Issues
- Verify MongoDB is running: `mongod`
- Check MONGODB_URI in .env file
- Ensure port 5000 is not in use

### Frontend Connection Issues
- Verify backend is running on port 5000
- Check browser console for CORS errors
- Clear browser cache and reload

### Login Issues
- Verify email and password are correct
- Check if user account exists
- Clear localStorage and try again

## Future Enhancements

- User roles and permissions (admin, team lead, employee)
- Task categories and tags
- Notifications and reminders
- Task dependencies and subtasks
- File attachments
- Team collaboration features
- Task comments and activity logs
- Email notifications
- Export tasks to CSV/PDF
