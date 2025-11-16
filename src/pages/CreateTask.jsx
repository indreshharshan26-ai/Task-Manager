import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { createTask } from '../utils/taskHelpers';
import TaskForm from '../components/TaskForm';

const CreateTask = () => {
  const navigate = useNavigate();
  const [tasks, updateTasks] = useLocalStorage();

  const handleSubmit = async (formData) => {
    const newTask = createTask(formData);
    updateTasks([...tasks, newTask]);
    navigate('/');
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Create New Task</h1>
        <button onClick={() => navigate('/')} className="btn btn-secondary">
          ← Back to Tasks
        </button>
      </div>

      <div className="page-content">
        <div className="form-container">
          <TaskForm
            onSubmit={handleSubmit}
            submitButtonText="Create Task"
          />
        </div>
      </div>
    </div>
  );
};

export default CreateTask;

