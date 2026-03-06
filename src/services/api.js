import axios from 'axios';

const API = axios.create({
    baseURL: 'https://assign8-todo-backend.onrender.com/api'
});

// Get all tasks
export const getAllTasks = () => API.get('/tasks');

// Get single task
export const getTaskById = (id) => API.get(`/tasks/${id}`);

// Create a new task
export const createTask = (taskData) => API.post('/tasks', taskData);

// Update task (full update)
export const updateTask = (id, taskData) => API.put(`/tasks/${id}`, taskData);

// Update task status (partial update)
export const updateTaskStatus = (id, taskData) => API.patch(`/tasks/${id}`, taskData);

// Delete a task
export const deleteTask = (id) => API.delete(`/tasks/${id}`);
