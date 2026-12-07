# milestone3-mongo-mongoose

Two Node.js REST API projects for Task Management using Express.js and MongoDB/Mongoose.

## Project 1: milestone3_mongo
- **Location**: `c:\node_codes\milestone3_mongo\`
- **Description**: Task Management System - Node.js, Express.js and MongoDB REST API
- **Technologies**: Node.js, Express.js, MongoDB, Mongoose, dotenv
- **Features**: 
  - CRUD operations for tasks (GET, POST, PUT, DELETE, PATCH)
  - Task filtering, searching, and sorting
  - Task statistics
  - RESTful API routes
- **How to run locally**:
  1. Navigate to folder: `cd milestone3_mongo`
  2. Install dependencies: `npm install`
  3. Ensure MongoDB is running
  4. Start server: `node server.js`
  5. API will be available at `http://localhost:3000/api/tasks`

- **Main dependencies**: dotenv, express, mongodb, mongoose

## Project 2: milestone3_mongoose
- **Location**: `c:\node_codes\milestone3_mongoose\`
- **Description**: Node.js REST API with Express and Mongoose
- **Technologies**: Node.js, Express.js, Mongoose
- **Features**:
  - Task CRUD operations (GET, POST, PUT, DELETE, PATCH)
  - Task statistics
  - Connected to MongoDB via Mongoose
  - RESTful API at `/api/tasks`
- **How to run locally**:
  1. Navigate to folder: `cd milestone3_mongoose`
  2. Install dependencies: `npm install`
  3. Ensure MongoDB is running (check .env for connection string)
  4. Start server: `node server.js`
  5. API will be available at `http://localhost:3000/api/tasks`

- **Main dependencies**: express, mongoose

## Common
- Both projects use port 3000
- Both use MongoDB for data persistence
- Both have task management functionality
- Sensitive configuration via .env files (excluded from Git via .gitignore)
- Git repository: `https://github.com/lathasumathi/milestone3-mongo-mongoose.git`