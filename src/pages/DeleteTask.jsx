import { useNavigate, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getTaskById, deleteTask } from '../utils/taskHelpers';

const DeleteTask = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [tasks, updateTasks] = useLocalStorage();

  const task = getTaskById(id);

  useEffect(() => {
    if (!task) {
      navigate('/');
    }
  }, [task, navigate]);

  if (!task) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1>Task Not Found</h1>
        </div>
        <div className="page-content">
          <p>The task you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    const success = deleteTask(id);
    if (success) {
      const updatedTasks = tasks.filter(t => t.id !== id);
      updateTasks(updatedTasks);
      navigate('/');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusClass = (status) => {
    return `status-badge status-${status}`;
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Delete Task</h1>
        <button onClick={() => navigate('/')} className="btn btn-secondary">
          ← Back to Tasks
        </button>
      </div>

      <div className="page-content">
        <div className="delete-confirmation">
          <div className="warning-box">
            <h2>⚠️ Warning</h2>
            <p>Are you sure you want to delete this task? This action cannot be undone.</p>
          </div>

          <div className="task-details-card">
            <h3>{task.title}</h3>
            <div className="task-detail-item">
              <strong>Description:</strong>
              <p>{task.description || <em>No description</em>}</p>
            </div>
            <div className="task-detail-item">
              <strong>Status:</strong>
              <span className={getStatusClass(task.status)}>
                {task.status.replace('-', ' ')}
              </span>
            </div>
            <div className="task-detail-item">
              <strong>Due Date:</strong>
              <span>{formatDate(task.dueDate)}</span>
            </div>
            <div className="task-detail-item">
              <strong>Created:</strong>
              <span>{formatDate(task.createdAt)}</span>
            </div>
          </div>

          <div className="delete-actions">
            <button
              onClick={() => navigate('/')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              className="btn btn-danger"
            >
              Delete Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteTask;

