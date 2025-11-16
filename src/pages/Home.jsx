import { useLocalStorage } from '../hooks/useLocalStorage';
import { useTaskFilter } from '../hooks/useTaskFilter';
import TaskTable from '../components/TaskTable';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import { Link } from 'react-router-dom';

const Home = () => {
  const [tasks, updateTasks] = useLocalStorage();
  const {
    searchQuery,
    statusFilter,
    sortField,
    sortDirection,
    currentPage,
    paginatedTasks,
    filteredAndSortedTasks,
    totalPages,
    setSearchQuery,
    setStatusFilter,
    setCurrentPage,
    handleSort,
  } = useTaskFilter(tasks);

  const totalFilteredTasks = filteredAndSortedTasks.length;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Task Management</h1>
        <Link to="/create" className="btn btn-primary">
          + Create New Task
        </Link>
      </div>

      <div className="page-content">
        <div className="filters-section">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search tasks by title or description..."
          />
        </div>

        <TaskTable
          tasks={paginatedTasks}
          sortField={sortField}
          sortDirection={sortDirection}
          onSort={handleSort}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />

        {totalFilteredTasks > 0 && (
          <div className="pagination-section">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
            <div className="pagination-info">
              Showing {Math.min(((currentPage - 1) * 5) + 1, totalFilteredTasks)} to {Math.min(currentPage * 5, totalFilteredTasks)} of {totalFilteredTasks} tasks
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;

