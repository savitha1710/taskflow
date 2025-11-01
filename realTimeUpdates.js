// src/utils/realTimeUpdates.js
// Helper functions to trigger real-time updates across components

/**
 * Trigger dashboard stats update when tasks are modified
 * Call this function whenever tasks are created, updated, or deleted
 */
export const triggerTasksUpdate = () => {
  // Dispatch custom event for same-window updates
  window.dispatchEvent(new CustomEvent('tasksUpdated'));
  
  // Also trigger storage event manually for same-window updates
  window.dispatchEvent(new StorageEvent('storage', {
    key: 'tasks',
    newValue: localStorage.getItem('tasks'),
    url: window.location.href
  }));
};

/**
 * Trigger dashboard stats update when alerts are modified
 * Call this function whenever alerts are created, updated, or deleted
 */
export const triggerAlertsUpdate = () => {
  // Dispatch custom event for same-window updates
  window.dispatchEvent(new CustomEvent('alertsUpdated'));
  
  // Also trigger storage event manually for same-window updates
  window.dispatchEvent(new StorageEvent('storage', {
    key: 'alerts',
    newValue: localStorage.getItem('alerts'),
    url: window.location.href
  }));
};

/**
 * Save task data and trigger updates
 * @param {Array} tasks - Array of task objects
 */
export const saveTasksAndUpdate = (tasks) => {
  try {
    // Add timestamp for tracking
    const tasksWithTimestamp = tasks.map(task => ({
      ...task,
      updatedAt: task.updatedAt || new Date().toISOString()
    }));
    
    localStorage.setItem('tasks', JSON.stringify(tasksWithTimestamp));
    triggerTasksUpdate();
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
};

/**
 * Save alert data and trigger updates
 * @param {Array} alerts - Array of alert objects
 */
export const saveAlertsAndUpdate = (alerts) => {
  try {
    // Add timestamp for tracking
    const alertsWithTimestamp = alerts.map(alert => ({
      ...alert,
      updatedAt: alert.updatedAt || new Date().toISOString()
    }));
    
    localStorage.setItem('alerts', JSON.stringify(alertsWithTimestamp));
    triggerAlertsUpdate();
  } catch (error) {
    console.error('Error saving alerts:', error);
  }
};

/**
 * Create a new task and update dashboard
 * @param {Object} taskData - Task object
 */
export const createTask = (taskData) => {
  try {
    const existingTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      status: taskData.status || 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const updatedTasks = [...existingTasks, newTask];
    saveTasksAndUpdate(updatedTasks);
    
    return newTask;
  } catch (error) {
    console.error('Error creating task:', error);
    return null;
  }
};

/**
 * Update an existing task and refresh dashboard
 * @param {string} taskId - Task ID
 * @param {Object} updates - Updates to apply
 */
export const updateTask = (taskId, updates) => {
  try {
    const existingTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const taskIndex = existingTasks.findIndex(task => task.id === taskId);
    
    if (taskIndex === -1) {
      console.error('Task not found:', taskId);
      return null;
    }
    
    const updatedTask = {
      ...existingTasks[taskIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    // Add completion timestamp if task is being completed
    if (updates.status === 'Completed' && existingTasks[taskIndex].status !== 'Completed') {
      updatedTask.completedAt = new Date().toISOString();
    }
    
    existingTasks[taskIndex] = updatedTask;
    saveTasksAndUpdate(existingTasks);
    
    return updatedTask;
  } catch (error) {
    console.error('Error updating task:', error);
    return null;
  }
};

/**
 * Delete a task and update dashboard
 * @param {string} taskId - Task ID to delete
 */
export const deleteTask = (taskId) => {
  try {
    const existingTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const filteredTasks = existingTasks.filter(task => task.id !== taskId);
    saveTasksAndUpdate(filteredTasks);
    
    return true;
  } catch (error) {
    console.error('Error deleting task:', error);
    return false;
  }
};

/**
 * Create a new alert and update dashboard
 * @param {Object} alertData - Alert object
 */
export const createAlert = (alertData) => {
  try {
    const existingAlerts = JSON.parse(localStorage.getItem('alerts') || '[]');
    const newAlert = {
      id: Date.now().toString(),
      ...alertData,
      read: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const updatedAlerts = [...existingAlerts, newAlert];
    saveAlertsAndUpdate(updatedAlerts);
    
    return newAlert;
  } catch (error) {
    console.error('Error creating alert:', error);
    return null;
  }
};

/**
 * Mark alert as read and update dashboard
 * @param {string} alertId - Alert ID
 */
export const markAlertAsRead = (alertId) => {
  try {
    const existingAlerts = JSON.parse(localStorage.getItem('alerts') || '[]');
    const alertIndex = existingAlerts.findIndex(alert => alert.id === alertId);
    
    if (alertIndex === -1) {
      console.error('Alert not found:', alertId);
      return null;
    }
    
    existingAlerts[alertIndex] = {
      ...existingAlerts[alertIndex],
      read: true,
      readAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    saveAlertsAndUpdate(existingAlerts);
    
    return existingAlerts[alertIndex];
  } catch (error) {
    console.error('Error marking alert as read:', error);
    return null;
  }
};

// Example usage in your components:
/*
// In TaskAssignment component
import { createTask, triggerTasksUpdate } from './utils/realTimeUpdates';

const handleTaskSubmit = (taskData) => {
  const newTask = createTask(taskData);
  if (newTask) {
    // Task created and dashboard will update automatically
    navigate('/view-tasks');
  }
};

// In ViewTasks component  
import { updateTask } from './utils/realTimeUpdates';

const handleStatusChange = (taskId, newStatus) => {
  const updatedTask = updateTask(taskId, { status: newStatus });
  if (updatedTask) {
    // Dashboard will update automatically
    setTasks(prev => prev.map(task => 
      task.id === taskId ? updatedTask : task
    ));
  }
};

// In SendAlerts component
import { createAlert } from './utils/realTimeUpdates';

const handleSendAlert = (alertData) => {
  const newAlert = createAlert(alertData);
  if (newAlert) {
    // Alert created and dashboard will update automatically
  }
};
*/