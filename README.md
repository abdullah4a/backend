### 📝 Task Management Backend

A simple backend service for managing tasks.
Provides RESTful APIs to create, read, update, and delete tasks with support for task status, priority, and timestamps.

### 🚀 Features

**Task CRUD operations**

Mark tasks as completed

Set task priority (High, Medium, Low)

Timestamps for creation and updates

MongoDB database integration

Ready for frontend integration (Vue + Quasar DataTable)

### 📦 Tech Stack

Node.js with Express.js

MongoDB with Mongoose ORM

Cors + dotenv for environment handling

Nodemon for local development

### ⚙️ Installation

Install dependencies:

```
npm install
```


Create a .env file:

```
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB_NAME=backend_mongo_db
```

**Start the development server:**

`npm run dev`


API will be available at:

`http://localhost:5000/api/tasks`

### 📖 API Endpoints
🔹 Get all tasks
```
GET /api/tasks
```