import { useNavigate, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getTaskById, updateTask } from '../utils/taskHelpers';
import TaskForm from '../components/TaskForm';

const EditTask = () => {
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

  const handleSubmit = async (formData) => {
    const updatedTask = updateTask(id, formData);
    if (updatedTask) {
      const updatedTasks = tasks.map(t => t.id === id ? updatedTask : t);
      updateTasks(updatedTasks);
      navigate('/');
    }
  };

  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    // If it's already in YYYY-MM-DD format, return as is
    if (dateString.match(/^\d{4}-\d{2}-\d{2}$/)) {
      return dateString;
    }
    // Otherwise, extract the date part from ISO string
    return dateString.split('T')[0];
  };

  const initialValues = {
    title: task.title,
    description: task.description,
    status: task.status,
    dueDate: formatDateForInput(task.dueDate),
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Edit Task</h1>
        <button onClick={() => navigate('/')} className="btn btn-secondary">
          ← Back to Tasks
        </button>
      </div>

      <div className="page-content">
        <div className="form-container">
          <TaskForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            submitButtonText="Update Task"
          />
        </div>
      </div>
    </div>
  );
};

export default EditTask;

