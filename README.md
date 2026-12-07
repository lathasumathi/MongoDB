# Task Management System - Milestone 3

A RESTful Task Management API built with **Node.js**, **Express.js**, and **MongoDB** (Mongoose). Supports full CRUD operations, filtering, searching, sorting, and task statistics.

---

## Project Overview

This is a backend-only REST API for managing tasks. It allows clients to create, read, update, and delete tasks, filter tasks by status and priority, search tasks by title, sort tasks by creation date or due date, and view task statistics. The project was built as a college milestone assignment and follows a beginner-friendly MVC structure (models, controllers, routes).

---

## Technologies

- **Node.js** — JavaScript runtime
- **Express.js** — Web framework for building the REST API
- **MongoDB** — NoSQL database
- **Mongoose** — ODM (Object Data Modeling) for MongoDB
- **dotenv** — Environment variable management

---

## Features

- Create a new task (`POST`)
- View all tasks (`GET`) with filtering, searching, and sorting
- View a single task by ID (`GET`)
- Update a task completely by ID (`PUT`)
- Update selected task fields by ID (`PATCH`)
- Delete a task by ID (`DELETE`)
- Filter tasks by status (`Pending`, `In-Progress`, `Completed`)
- Filter tasks by priority (`Low`, `Medium`, `High`)
- Search tasks by title (case-insensitive partial match)
- Sort tasks by `latest`, `oldest`, or `dueDate`
- Task statistics (total, pending, in-progress, completed counts)
- Input validation for required fields and enum values
- Invalid ObjectId handling (400 Bad Request)
- Proper HTTP status codes (200, 201, 400, 404, 500)
- Centralized error handling middleware
- Automatic `createdAt` and `updatedAt` timestamps

---

## Folder Structure

```
milestone3/
├── config/
│   └── db.js              # MongoDB/Mongoose connection
├── controllers/
│   └── taskController.js  # Controller logic for all task routes
├── models/
│   └── Task.js            # Mongoose schema and model
├── routes/
│   └── taskroutes.js      # Express route definitions
├── .env                   # Environment variables (local, not committed)
├── .env.example           # Example environment variables template
├── .gitignore             # Files/folders ignored by Git
├── package.json           # Project metadata and dependencies
├── server.js              # Express app entry point
└── README.md              # Project documentation
```

---

## Installation and Execution Steps

### Prerequisites

- Node.js installed (v18 or higher recommended)
- MongoDB installed locally **or** a MongoDB Atlas account

### 1. Clone / Open the Project

```bash
# If you have a Git repository:
git clone <your-repo-url>
cd milestone3
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy the example file and update the values:

```bash
copy .env.example .env
```

Edit `.env` and set your MongoDB connection string:

```
MONGO_URI=mongodb://localhost:27017/taskmanager
PORT=3000
```

For MongoDB Atlas, replace the URI with your Atlas connection string:

```
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/taskmanager?retryWrites=true&w=majority
PORT=3000
```

### 4. Run the Server

```bash
npm start
```

You should see:

```
Server started on port 3000
MongoDB connected successfully
```

The API will be available at `http://localhost:3000`.

---

## MongoDB Setup

### Option A: Local MongoDB

1. Install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community).
2. Start the MongoDB service (default port `27017`).
3. The `.env` file already points to `mongodb://localhost:27017/taskmanager`.

### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new cluster and a database user.
3. Whitelist your IP address (or allow access from anywhere `0.0.0.0/0`).
4. Get your connection string from Atlas (click **Connect** → **Connect your application**).
5. Replace `MONGO_URI` in `.env` with your Atlas URI.
6. Commit and push — Render will read `MONGO_URI` from its environment variables.

---

## API Documentation

Base URL (local): `http://localhost:3000`  
All task routes are mounted under `/api/tasks`.

### 1. GET / — Root Route

Check that the API is running.

**Request:**

```http
GET /
```

**Response (200):**

```json
{
  "message": "Task Management API is running"
}
```

---

### 2. POST /api/tasks — Create a Task

**Request:**

```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Complete project report",
  "description": "Finish the milestone 3 documentation",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-12-10"
}
```

**Response (201):**

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "6b1265094d5089cf5aae2118",
    "title": "Complete project report",
    "description": "Finish the milestone 3 documentation",
    "status": "Pending",
    "priority": "High",
    "dueDate": "2026-12-10T00:00:00.000Z",
    "createdAt": "2026-12-04T07:00:25.324Z",
    "updatedAt": "2026-12-04T07:00:25.324Z"
  }
}
```

**Validation Errors (400):**

- Missing title → `{ "success": false, "message": "Title is required" }`
- Invalid status → Mongoose enum error
- Invalid dueDate → Mongoose cast error

---

### 3. GET /api/tasks — View All Tasks

Supports query parameters for filtering, searching, and sorting.

**Query Parameters:**
| Parameter | Description | Example |
|-----------|-------------|---------|
| `status` | Filter by task status | `?status=Pending` |
| `priority` | Filter by task priority | `?priority=High` |
| `search` | Search by title (partial, case-insensitive) | `?search=report` |
| `sort` | Sort order: `latest`, `oldest`, `dueDate` | `?sort=latest` |

**Request (all filters):**

```http
GET /api/tasks?status=Pending&priority=High&search=report&sort=latest
```

**Response (200):**

```json
{
  "success": true,
  "count": 2,
  "data": [ { ...task objects... } ]
}
```

---

### 4. GET /api/tasks/:id — View a Single Task

**Request:**

```http
GET /api/tasks/6b1265094d5089cf5aae2118
```

**Response (200):**

```json
{
  "success": true,
  "data": { ...task object... }
}
```

**Error Responses:**

- Invalid ID format → `400` `{ "success": false, "message": "Invalid task ID format" }`
- Task not found → `404` `{ "success": false, "message": "Task not found" }`

---
### 5. PUT /api/tasks/:id — Update a Complete Task

**Request:**
```http
PUT /api/tasks/:id
Content-Type: application/json

{
  "title": "Prepare API Documentation",
  "description": "Documentation and screenshots completed",
  "status": "Completed",
  "priority": "High",
  "dueDate": "2026-12-20"
}

```

**Response (200):**
```
{
  "success": true,
  "message": "Task updated successfully",
  "data": { ...updated task object... }
}

```
### 6. PATCH /api/tasks/:id — Update a Task

**Request:**

```http
PATCH /api/tasks/6b1265094d5089cf5aae2118
Content-Type: application/json

{
  "title": "Complete project report (updated)",
  "status": "Completed"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": { ...updated task object... }
}
```

**Error Responses:**

- Invalid ID format → `400`
- Task not found → `404`
- Validation error → `400`

---

### 7. DELETE /api/tasks/:id — Delete a Task

**Request:**

```http
DELETE /api/tasks/6b1265094d5089cf5aae2118
```

**Response (200):**

```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": { ...deleted task object... }
}
```

**Error Responses:**

- Invalid ID format → `400`
- Task not found → `404`

---

### 8. GET /api/tasks/stats — Task Statistics

Returns counts grouped by status.

**Request:**

```http
GET /api/tasks/stats
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "total": 5,
    "pending": 2,
    "inProgress": 2,
    "completed": 1
  }
}
```

---

## Request Examples (Postman Collection Summary)

| #   | Method | Endpoint                    | Body                                              | Purpose            |
| --- | ------ | --------------------------- | ------------------------------------------------- | ------------------ |
| 1   | GET    | `/`                         | —                                                 | Health check       |
| 2   | POST   | `/api/tasks`                | `{title, description, status, priority, dueDate}` | Create task        |
| 3   | GET    | `/api/tasks`                | —                                                 | Get all tasks      |
| 4   | GET    | `/api/tasks?status=Pending` | —                                                 | Filter by status   |
| 5   | GET    | `/api/tasks?priority=High`  | —                                                 | Filter by priority |
| 6   | GET    | `/api/tasks?search=report`  | —                                                 | Search by title    |
| 7   | GET    | `/api/tasks?sort=latest`    | —                                                 | Sort by latest     |
| 8   | GET    | `/api/tasks?sort=oldest`    | —                                                 | Sort by oldest     |
| 9   | GET    | `/api/tasks?sort=dueDate`   | —                                                 | Sort by due date   |
| 10  | GET    | `/api/tasks/stats`          | —                                                 | Task statistics    |
| 11  | GET    | `/api/tasks/:id`            | —                                                 | Get single task    |
| 12  | PATCH  | `/api/tasks/:id`            | `{title, status, ...}`                            | Update task        |
| 13  | DELETE | `/api/tasks/:id`            | —                                                 | Delete task        |
| 14  | PUT    | `/api/tasks/:id`            | `{title, description, status, priority, dueDate}` | Update task        |

---

## Postman Testing

All endpoints were tested using Postman. Test scenarios included:

1. Create task — valid payload (201)
2. Get all tasks — returns list (200)
3. Get task by ID — valid ID (200)
4. Update task — partial update (200)
5. Delete task — removes record (200)
6. Filter by status — `?status=Pending` (200)
7. Filter by priority — `?priority=High` (200)
8. Search by title — `?search=deploy` (200)
9. Sort tasks — `?sort=latest`, `?sort=oldest`, `?sort=dueDate` (200)
10. Task statistics — `/api/tasks/stats` (200)
11. Invalid inputs — missing title, bad enum, bad date (400)
12. Invalid IDs — malformed ObjectId (400)
13. Missing tasks — valid format, not found (404)

**Note:** Capture actual Postman request/response screenshots and paste them into `Milestone3_API_Testing.docx`.

---

## Deployment Information (Render + MongoDB Atlas)

This project is ready for deployment on [Render](https://render.com) using MongoDB Atlas.

### Render Deployment Steps

1. Push this repository to GitHub.
2. Create a new **Web Service** on Render and connect your GitHub repo.
3. Set the following environment variables in the Render dashboard:
   - `MONGO_URI` — your MongoDB Atlas connection string
   - `PORT` — `10000` (Render assigns this automatically; the code uses `process.env.PORT || 3000`)
4. Set the build command: `npm install`
5. Set the start command: `npm start`
6. Deploy and test the live URL.

### Render Configuration Checklist

- [ ] Code pushed to GitHub
- [ ] `package.json` has `"start": "node server.js"`
- [ ] `MONGO_URI` set in Render environment variables (MongoDB Atlas URI)
- [ ] `.env` is in `.gitignore` (never commit real credentials)
- [ ] MongoDB Atlas IP whitelist allows Render (or allow `0.0.0.0/0`)

---

## AI Assistance Disclosure

This project was developed with guidance from an AI coding assistant (Cline). The assistant helped with:

- Reviewing existing code and identifying missing requirements
- Fixing bugs in the controller (null-guard, input validation)
- Creating `package.json`, `.env.example`, `.gitignore`, and `README.md`
- Generating API test scripts and Postman testing guidance
- Preparing deployment instructions, Git workflow, and viva questions

All code was inspected, tested, and verified by the student before submission.

---

## License

ISC

---

## API Testing Status

All endpoints were verified with real HTTP requests against a locally running server (Node.js v22.18.0, MongoDB Server 9.0):

| Test                              | Status             |
| --------------------------------- | ------------------ |
| Create task (valid)               | ✅ 201 Created     |
| Get all tasks                     | ✅ 200 OK          |
| Get task by ID (valid)            | ✅ 200 OK          |
| Update task (valid)               | ✅ 200 OK          |
| Delete task (valid)               | ✅ 200 OK          |
| Filter by status                  | ✅ 200 OK          |
| Filter by priority                | ✅ 200 OK          |
| Search by title                   | ✅ 200 OK          |
| Sort by latest / oldest / dueDate | ✅ 200 OK          |
| Task statistics                   | ✅ 200 OK          |
| Missing title (validation)        | ✅ 400 Bad Request |
| Invalid status enum               | ✅ 400 Bad Request |
| Invalid dueDate format            | ✅ 400 Bad Request |
| Invalid ObjectId format           | ✅ 400 Bad Request |
| Valid ID, task not found          | ✅ 404 Not Found   |
| Deleted task re-fetch             | ✅ 404 Not Found   |
| Null title in update (bug fix)    | ✅ 400 Bad Request |
| Null description in update        | ✅ 200 OK          |

Capture actual Postman screenshots for each test and paste into `Milestone3_API_Testing.docx`.
