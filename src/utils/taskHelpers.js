// Utility functions for task CRUD operations

const STORAGE_KEY = 'tasks';

/**
 * Get all tasks from localStorage
 * @returns {Array} Array of tasks
 */
export const getTasks = () => {
  try {
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
  } catch (error) {
    console.error('Error getting tasks from localStorage:', error);
    return [];
  }
};

/**
 * Save tasks to localStorage
 * @param {Array} tasks - Array of tasks to save
 */
export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks to localStorage:', error);
  }
};

/**
 * Get a task by ID
 * @param {string} id - Task ID
 * @returns {Object|null} Task object or null if not found
 */
export const getTaskById = (id) => {
  const tasks = getTasks();
  return tasks.find(task => task.id === id) || null;
};

/**
 * Create a new task
 * @param {Object} taskData - Task data (title, description, status, dueDate)
 * @returns {Object} Created task with ID and createdAt
 */
export const createTask = (taskData) => {
  const tasks = getTasks();
  const newTask = {
    id: Date.now().toString() + Math.random().toString(36).substring(2, 11),
    ...taskData,
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
};

/**
 * Update an existing task
 * @param {string} id - Task ID
 * @param {Object} taskData - Updated task data
 * @returns {Object|null} Updated task or null if not found
 */
export const updateTask = (id, taskData) => {
  const tasks = getTasks();
  const taskIndex = tasks.findIndex(task => task.id === id);
  
  if (taskIndex === -1) {
    return null;
  }
  
  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...taskData,
  };
  saveTasks(tasks);
  return tasks[taskIndex];
};

/**
 * Delete a task by ID
 * @param {string} id - Task ID
 * @returns {boolean} True if task was deleted, false if not found
 */
export const deleteTask = (id) => {
  const tasks = getTasks();
  const initialLength = tasks.length;
  const filteredTasks = tasks.filter(task => task.id !== id);
  
  if (filteredTasks.length < initialLength) {
    saveTasks(filteredTasks);
    return true;
  }
  
  return false;
};

