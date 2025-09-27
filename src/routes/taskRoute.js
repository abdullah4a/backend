const express = require('express');
const { getTasks, postTask, putTask, deleteTask } = require('../controllers/taskController');

const router = express.Router();

/**
 * GET /api/tasks (Get all tasks)
 * POST /api/tasks (Create a new task)
 * Note: You can add query parameters for filtering, pagination, etc. if needed.
 */
router.route('/')
    .get(getTasks)
    .post(postTask);

/**
 * PUT /api/tasks/:id (Update a task by ID)
 * DELETE /api/tasks/:id (Delete a task by ID)
 * 
 * Note: GET /api/tasks/:id (Get a single task by ID) can also be added if needed.
 */
router.route('/:id')
    .put(putTask)
    .delete(deleteTask);

module.exports = router;
