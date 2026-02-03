import { createContext, useContext, useState, useCallback } from 'react';
import { taskService } from '../services';
import toast from 'react-hot-toast';

const TaskContext = createContext(null);

/**
 * Task Provider Component
 * Manages task-related state and operations
 */
export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [currentTask, setCurrentTask] = useState(null);
  const [myPostedTasks, setMyPostedTasks] = useState([]);
  const [myAcceptedTasks, setMyAcceptedTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  });
  const [loading, setLoading] = useState(false);

  /**
   * Fetch all tasks with filters
   */
  const fetchTasks = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const response = await taskService.getTasks(params);
      setTasks(response.data.tasks);
      setPagination(response.data.pagination);
      return { success: true, data: response.data };
    } catch (error) {
      toast.error('Failed to fetch tasks');
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Fetch a single task
   */
  const fetchTask = useCallback(async (id) => {
    setLoading(true);
    try {
      const response = await taskService.getTask(id);
      setCurrentTask(response.data.task);
      return { success: true, data: response.data.task };
    } catch (error) {
      toast.error('Failed to fetch task');
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Create a new task
   */
  const createTask = async (taskData) => {
    setLoading(true);
    try {
      const response = await taskService.createTask(taskData);
      toast.success('Task created successfully!');
      return { success: true, data: response.data.task };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create task';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update a task
   */
  const updateTask = async (id, taskData) => {
    setLoading(true);
    try {
      const response = await taskService.updateTask(id, taskData);
      setCurrentTask(response.data.task);
      toast.success('Task updated successfully!');
      return { success: true, data: response.data.task };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update task';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete a task
   */
  const deleteTask = async (id) => {
    try {
      await taskService.deleteTask(id);
      setTasks(prev => prev.filter(t => t._id !== id));
      setMyPostedTasks(prev => prev.filter(t => t._id !== id));
      toast.success('Task deleted successfully!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete task';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  /**
   * Accept a task
   */
  const acceptTask = async (id) => {
    try {
      const response = await taskService.acceptTask(id);
      setCurrentTask(response.data.task);
      toast.success('Task accepted! Contact the creator to discuss details.');
      return { success: true, data: response.data.task };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to accept task';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  /**
   * Complete a task
   */
  const completeTask = async (id) => {
    try {
      const response = await taskService.completeTask(id);
      setCurrentTask(response.data.task);
      toast.success('Task marked as completed! Waiting for confirmation.');
      return { success: true, data: response.data.task };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to complete task';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  /**
   * Confirm task completion
   */
  const confirmTask = async (id) => {
    try {
      const response = await taskService.confirmTask(id);
      setCurrentTask(response.data.task);
      toast.success('Task confirmed! Please arrange payment offline.');
      return { success: true, data: response.data.task };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to confirm task';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  /**
   * Cancel a task
   */
  const cancelTask = async (id) => {
    try {
      const response = await taskService.cancelTask(id);
      setCurrentTask(response.data.task);
      toast.success('Task cancelled');
      return { success: true, data: response.data.task };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to cancel task';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  /**
   * Fetch user's posted tasks
   */
  const fetchMyPostedTasks = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const response = await taskService.getMyPostedTasks(params);
      setMyPostedTasks(response.data.tasks);
      return { success: true, data: response.data };
    } catch (error) {
      toast.error('Failed to fetch your posted tasks');
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Fetch user's accepted tasks
   */
  const fetchMyAcceptedTasks = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const response = await taskService.getMyAcceptedTasks(params);
      setMyAcceptedTasks(response.data.tasks);
      return { success: true, data: response.data };
    } catch (error) {
      toast.error('Failed to fetch your accepted tasks');
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Fetch user's stats
   */
  const fetchStats = useCallback(async () => {
    try {
      const response = await taskService.getMyStats();
      setStats(response.data);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false };
    }
  }, []);

  const value = {
    tasks,
    currentTask,
    myPostedTasks,
    myAcceptedTasks,
    stats,
    pagination,
    loading,
    fetchTasks,
    fetchTask,
    createTask,
    updateTask,
    deleteTask,
    acceptTask,
    completeTask,
    confirmTask,
    cancelTask,
    fetchMyPostedTasks,
    fetchMyAcceptedTasks,
    fetchStats,
    setCurrentTask,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

/**
 * Custom hook to use task context
 */
export function useTask() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
}

export default TaskContext;
