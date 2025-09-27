const taskService = require('../services/taskService'); // Import the service layer

/**
 * @desc Get all tasks
 * @route GET /api/tasks
 * @access Public (or Private, depending on app)
 */
const getTasks = async (req, res) => {
    try {
        // Controller delegates the task retrieval to the service
        const tasks = await taskService.getTaskList();

        res.status(200).json({
            success: true,
            message: 'Successfully fetched all tasks.',
            data: tasks,
        });
    } catch (error) {
        console.error('Controller Error (getTasks):', error);
        res.status(500).json({ success: false, message: 'Server error while fetching tasks.' });
    }
};

/**
 * @desc Create a new task
 * @route POST /api/tasks
 * @access Private (e.g., requires authentication)
 */
const postTask = async (req, res) => {
    const reqBody = req.body;
    
    // Controller handles input validation
    if (!reqBody.title) {
        return res.status(400).json({ success: false, message: 'Please provide a title for the task.' });
    }

    try {
        const newTask = await taskService.createTask({ ...reqBody });

        res.status(201).json({
            success: true,
            message: 'Task successfully created.',
            data: newTask,
        });
    } catch (error) {
        console.error('Controller Error (postTask):', error);
        res.status(500).json({ success: false, message: 'Server error while creating task.' });
    }
};

/**
 * @desc Update a specific task
 * @route PUT /api/tasks/:id
 * @access Private
 */
const putTask = async (req, res) => {
    const taskId = req.params.id;
    const updateData = req.body;

    try {
        // Controller calls the service method
        const updatedTask = await taskService.updateTask(taskId, updateData);

        // Controller handles response based on service result
        if (!updatedTask) {
            return res.status(404).json({ success: false, message: 'Task not found.' });
        }

        res.status(200).json({
            success: true,
            message: `Task ${taskId} successfully updated.`,
            data: updatedTask,
        });
    } catch (error) {
        console.error('Controller Error (putTask):', error);
        res.status(500).json({ success: false, message: 'Server error while updating task.' });
    }
};

/**
 * @desc Delete a specific task
 * @route DELETE /api/tasks/:id
 * @access Private
 */
const deleteTask = async (req, res) => {
    const taskId = req.params.id;

    try {
        // Controller calls the service method
        const deletedTask = await taskService.deleteTask(taskId);

        // Controller handles response based on service result
        if (!deletedTask) {
            return res.status(404).json({ success: false, message: 'Task not found.' });
        }

        res.status(200).json({
            success: true,
            message: `Task ${taskId} successfully deleted.`,
            data: deletedTask,
        });
    } catch (error) {
        console.error('Controller Error (deleteTask):', error);
        res.status(500).json({ success: false, message: 'Server error while deleting task.' });
    }
};

module.exports = {
    getTasks,
    postTask,
    putTask,
    deleteTask
};
