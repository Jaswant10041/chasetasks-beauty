import api from './api';

/**
 * Task Service
 * Handles all task-related API calls
 */
const taskService = {
  /**
   * Get all tasks with optional filters
   */
  getTasks: async (params = {}) => {
    const response = await api.get('/tasks', { params });
    return response.data;
  },

  /**
   * Get a single task by ID
   */
  getTask: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  /**
   * Create a new task
   */
  createTask: async (taskData) => {
    const response = await api.post('/tasks', taskData);
    return response.data;
  },

  /**
   * Update a task
   */
  updateTask: async (id, taskData) => {
    const response = await api.put(`/tasks/${id}`, taskData);
    return response.data;
  },

  /**
   * Delete a task
   */
  deleteTask: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },

  /**
   * Accept a task
   */
  acceptTask: async (id) => {
    const response = await api.post(`/tasks/${id}/accept`);
    return response.data;
  },

  /**
   * Mark task as completed
   */
  completeTask: async (id) => {
    const response = await api.post(`/tasks/${id}/complete`);
    return response.data;
  },

  /**
   * Confirm task completion
   */
  confirmTask: async (id) => {
    const response = await api.post(`/tasks/${id}/confirm`);
    return response.data;
  },

  /**
   * Cancel a task
   */
  cancelTask: async (id) => {
    const response = await api.post(`/tasks/${id}/cancel`);
    return response.data;
  },

  /**
   * Get tasks posted by current user
   */
  getMyPostedTasks: async (params = {}) => {
    const response = await api.get('/tasks/my/posted', { params });
    return response.data;
  },

  /**
   * Get tasks accepted by current user
   */
  getMyAcceptedTasks: async (params = {}) => {
    const response = await api.get('/tasks/my/accepted', { params });
    return response.data;
  },

  /**
   * Get user's task statistics
   */
  getMyStats: async () => {
    const response = await api.get('/tasks/my/stats');
    return response.data;
  },
};

export default taskService;
