import { Link } from 'react-router-dom';

const TaskTable = ({ tasks, sortField, sortDirection, onSort, statusFilter, onStatusFilterChange }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusClass = (status) => {
    return `status-badge status-${status}`;
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return '↕️';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  if (tasks.length === 0) {
    return (
      <div className="no-tasks">
        <p>No tasks found. Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <div className="table-filters">
        <div className="filter-group">
          <label htmlFor="status-filter">Filter by Status:</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="status-filter-select"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <table className="task-table">
        <thead>
          <tr>
            <th onClick={() => onSort('title')} className="sortable">
              Title {getSortIcon('title')}
            </th>
            <th onClick={() => onSort('description')} className="sortable">
              Description {getSortIcon('description')}
            </th>
            <th onClick={() => onSort('status')} className="sortable">
              Status {getSortIcon('status')}
            </th>
            <th onClick={() => onSort('dueDate')} className="sortable">
              Due Date {getSortIcon('dueDate')}
            </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td className="task-title">{task.title}</td>
              <td className="task-description">
                {task.description || <em>No description</em>}
              </td>
              <td>
                <span className={getStatusClass(task.status)}>
                  {task.status.replace('-', ' ')}
                </span>
              </td>
              <td>{formatDate(task.dueDate)}</td>
              <td className="actions">
                <Link
                  to={`/edit/${task.id}`}
                  className="btn btn-sm btn-edit"
                >
                  Edit
                </Link>
                <Link
                  to={`/delete/${task.id}`}
                  className="btn btn-sm btn-delete"
                >
                  Delete
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;

