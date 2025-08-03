import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Check, X } from 'lucide-react';

interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/tasks');
      const data = await response.json();
      
      if (data.success) {
        setTasks(data.tasks);
      } else {
        setError('Failed to fetch tasks');
      }
    } catch (err) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newTaskText.trim()) return;

    try {
      setLoading(true);
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: newTaskText.trim() }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setTasks(prev => [...prev, data.task]);
        setNewTaskText('');
        setError(null);
      } else {
        setError(data.error || 'Failed to add task');
      }
    } catch (err) {
      setError('Failed to add task');
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = async (taskId: string, completed: boolean) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completed }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setTasks(prev => 
          prev.map(task => 
            task.id === taskId ? { ...task, completed } : task
          )
        );
        setError(null);
      } else {
        setError(data.error || 'Failed to update task');
      }
    } catch (err) {
      setError('Failed to update task');
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE',
      });
      
      const data = await response.json();
      
      if (data.success) {
        setTasks(prev => prev.filter(task => task.id !== taskId));
        setError(null);
      } else {
        setError(data.error || 'Failed to delete task');
      }
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  return (
    <div className="h-full animate-slide-up">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 animate-slide-down">Task Manager</h2>
      
      {/* Add Task Form */}
      <form onSubmit={addTask} className="mb-6 animate-slide-up" style={{animationDelay: '0.1s'}}>
        <div className="flex gap-2">
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent hover-lift transition-all duration-300"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !newTaskText.trim()}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all duration-300 hover-scale hover-glow"
          >
            <Plus size={18} className={loading ? 'animate-spin' : ''} />
            Add Task
          </button>
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center gap-2 animate-slide-down">
          <X size={18} className="animate-pulse" />
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && tasks.length === 0 && (
        <div className="text-center py-8 text-gray-500 animate-pulse">
          <div className="loading-spinner mx-auto mb-2"></div>
          Loading tasks...
        </div>
      )}

      {/* Tasks List */}
      <div className="space-y-3">
        {tasks.length === 0 && !loading ? (
          <div className="text-center py-8 text-gray-500 animate-scale-in">
            No tasks yet. Add your first task above!
          </div>
        ) : (
          tasks.map((task, index) => (
            <div
              key={task.id}
              className={`p-4 border rounded-lg transition-all duration-300 animate-slide-up hover-lift glass ${
                task.completed
                  ? 'bg-gray-50 border-gray-200 task-complete'
                  : 'bg-white border-gray-300 hover:shadow-lg hover-glow'
              }`}
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex items-center gap-3">
                {/* Checkbox */}
                <button
                  onClick={() => toggleTask(task.id, !task.completed)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 hover-scale ${
                    task.completed
                      ? 'bg-green-500 border-green-500 text-white animate-bounce'
                      : 'border-gray-300 hover:border-green-400 hover-glow'
                  }`}
                >
                  {task.completed && <Check size={14} className="animate-scale-in" />}
                </button>

                {/* Task Text */}
                <span
                  className={`flex-1 transition-all duration-200 ${
                    task.completed
                      ? 'text-gray-500 line-through'
                      : 'text-gray-800'
                  }`}
                >
                  {task.text}
                </span>

                {/* Delete Button */}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-300 hover-scale hover-pulse task-delete"
                  title="Delete task"
                >
                  <Trash2 size={16} className="transition-transform duration-300 hover:rotate-12" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Task Summary */}
      {tasks.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200 animate-slide-up" style={{animationDelay: '0.3s'}}>
          <div className="text-sm text-gray-600 text-center glass p-3 rounded-lg hover-lift">
            <span className="font-semibold text-primary">{tasks.filter(task => task.completed).length}</span> of <span className="font-semibold">{tasks.length}</span> tasks completed
            {tasks.filter(task => task.completed).length === tasks.length && tasks.length > 0 && (
              <span className="ml-2 animate-bounce">🎉</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManager;