import { useState, useEffect } from 'react';
import { getTasks, saveTasks } from '../utils/taskHelpers';

/**
 * Custom hook to manage tasks in localStorage
 * @returns {[Array, Function]} [tasks, setTasks]
 */
export const useLocalStorage = () => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasInitialized, setHasInitialized] = useState(false);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const loadTasks = () => {
      try {
        const storedTasks = getTasks();
        setTasks(Array.isArray(storedTasks) ? storedTasks : []);
      } catch (error) {
        console.error('Error loading tasks:', error);
        setTasks([]);
      } finally {
        setIsLoading(false);
        setHasInitialized(true);
      }
    };

    loadTasks();
  }, []);

  // Save tasks to localStorage whenever tasks change (but only after initial load)
  useEffect(() => {
    if (hasInitialized && !isLoading) {
      try {
        saveTasks(tasks);
      } catch (error) {
        console.error('Error saving tasks:', error);
      }
    }
  }, [tasks, isLoading, hasInitialized]);

  const updateTasks = (newTasks) => {
    setTasks(Array.isArray(newTasks) ? newTasks : []);
  };

  return [tasks, updateTasks, isLoading];
};

