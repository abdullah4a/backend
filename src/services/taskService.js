const Task = require('../models/taskModel');

const getTaskList = async (filters = {}) => {
    try {
        const { status, priority } = filters;
        
        let query = {};
        if (status !== undefined) {
            query.completed = status === 'true';
        }
        if (priority) {
            query.priority = priority;
        }

        const tasks = await Task.find(query).sort({ createdAt: -1 });
        return tasks;
    } catch (error) {
        throw new Error(`Failed to fetch tasks: ${error.message}`);
    }
};

const createTask = async (taskData) => {
    try {
        const newTask = new Task(taskData);
        const savedTask = await newTask.save();
        return savedTask;
    } catch (error) {
        if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map(err => err.message);
            throw new Error(`Validation failed: ${validationErrors.join(', ')}`);
        }
        throw new Error(`Failed to create task: ${error.message}`);
    }
};

const updateTask = async (taskId, updateData) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            taskId, 
            updateData, 
            { 
                new: true, 
                runValidators: true 
            }
        );
        
        if (!updatedTask) {
            throw new Error('Task not found');
        }

        return updatedTask;
    } catch (error) {
        if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map(err => err.message);
            throw new Error(`Validation failed: ${validationErrors.join(', ')}`);
        }
        if (error.name === 'CastError') {
            throw new Error('Invalid task ID format');
        }
        throw new Error(`Failed to update task: ${error.message}`);
    }
};

const deleteTask = async (taskId) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(taskId);
        
        if (!deletedTask) {
            throw new Error('Task not found');
        }

        return { message: 'Task deleted successfully', deletedTask };
    } catch (error) {
        if (error.name === 'CastError') {
            throw new Error('Invalid task ID format');
        }
        throw new Error(`Failed to delete task: ${error.message}`);
    }
};

const getTaskById = async (taskId) => {
    try {
        const task = await Task.findById(taskId);
        
        if (!task) {
            throw new Error('Task not found');
        }

        return task;
    } catch (error) {
        if (error.name === 'CastError') {
            throw new Error('Invalid task ID format');
        }
        throw new Error(`Failed to fetch task: ${error.message}`);
    }
};

module.exports = {
    getTaskList,
    createTask,
    updateTask,
    deleteTask,
    getTaskById,
};