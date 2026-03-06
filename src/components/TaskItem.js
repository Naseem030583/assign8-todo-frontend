import React, { useState } from 'react';

const TaskItem = ({ task, onDelete, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editDescription, setEditDescription] = useState(task.description);

    const handleStatusChange = () => {
        const newStatus = task.status === 'pending' ? 'completed' : 'pending';
        onUpdate(task._id, { status: newStatus });
    };

    const handleEdit = () => {
        onUpdate(task._id, { title: editTitle, description: editDescription });
        setIsEditing(false);
    };

    return (
        <div className={`task-item ${task.status}`}>
            {isEditing ? (
                <div className="edit-form">
                    <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <input
                        type="text"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                    />
                    <button onClick={handleEdit} className="save-btn">Save</button>
                    <button onClick={() => setIsEditing(false)} className="cancel-btn">Cancel</button>
                </div>
            ) : (
                <>
                    <div className="task-info">
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                        <span className={`status-badge ${task.status}`}>
                            {task.status}
                        </span>
                    </div>
                    <div className="task-actions">
                        <button onClick={handleStatusChange} className="status-btn">
                            {task.status === 'pending' ? '✅ Complete' : '↩️ Undo'}
                        </button>
                        <button onClick={() => setIsEditing(true)} className="edit-btn">✏️ Edit</button>
                        <button onClick={() => onDelete(task._id)} className="delete-btn">🗑️ Delete</button>
                    </div>
                </>
            )}
        </div>
    );
};

export default TaskItem;