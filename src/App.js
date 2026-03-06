import React, { useState, useEffect } from 'react';
import { getAllTasks, createTask, updateTask, deleteTask } from './services/api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch all tasks when app loads
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await getAllTasks();
            setTasks(response.data);
            setLoading(false);
        } catch (error) {
            console.log('Error fetching tasks:', error);
            setLoading(false);
        }
    };

    // Add a new task
    const handleAddTask = async (taskData) => {
        try {
            await createTask(taskData);
            fetchTasks();
        } catch (error) {
            console.log('Error adding task:', error);
        }
    };

    // Update a task
    const handleUpdateTask = async (id, taskData) => {
        try {
            await updateTask(id, taskData);
            fetchTasks();
        } catch (error) {
            console.log('Error updating task:', error);
        }
    };

    // Delete a task
    const handleDeleteTask = async (id) => {
        try {
            await deleteTask(id);
            fetchTasks();
        } catch (error) {
            console.log('Error deleting task:', error);
        }
    };

    if (loading) {
        return <div className="loading">Loading tasks...</div>;
    }

    return (
        <div className="App">
            <h1>📝 To-Do List App</h1>
            <TaskForm onAddTask={handleAddTask} />
            <TaskList
                tasks={tasks}
                onDelete={handleDeleteTask}
                onUpdate={handleUpdateTask}
            />
        </div>
    );
}

export default App;