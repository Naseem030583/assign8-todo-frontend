import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onDelete, onUpdate }) => {
    if (tasks.length === 0) {
        return <p className="no-tasks">No tasks yet. Add one above!</p>;
    }

    return (
        <div className="task-list">
            <h2>Your Tasks ({tasks.length})</h2>
            {tasks.map((task) => (
                <TaskItem
                    key={task._id}
                    task={task}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                />
            ))}
        </div>
    );
};

export default TaskList;