import express, { type Request, type Response } from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Task interface
interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

// In-memory storage for tasks
let tasks: Task[] = [
  {
    id: '1',
    text: 'Welcome to QuickTask AI!',
    completed: false,
    createdAt: new Date()
  }
];

/**
 * GET /api/tasks - Retrieve all tasks
 */
router.get('/', (req: Request, res: Response): void => {
  try {
    res.status(200).json({
      success: true,
      tasks: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve tasks'
    });
  }
});

/**
 * POST /api/tasks - Add a new task
 */
router.post('/', (req: Request, res: Response): void => {
  try {
    const { text } = req.body;
    
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      res.status(400).json({
        success: false,
        error: 'Task text is required and must be a non-empty string'
      });
      return;
    }

    const newTask: Task = {
      id: uuidv4(),
      text: text.trim(),
      completed: false,
      createdAt: new Date()
    };

    tasks.push(newTask);

    res.status(201).json({
      success: true,
      task: newTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create task'
    });
  }
});

/**
 * PUT /api/tasks/:id - Toggle task completion status
 */
router.put('/:id', (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const { completed } = req.body;

    if (typeof completed !== 'boolean') {
      res.status(400).json({
        success: false,
        error: 'Completed status must be a boolean'
      });
      return;
    }

    const taskIndex = tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
      res.status(404).json({
        success: false,
        error: 'Task not found'
      });
      return;
    }

    tasks[taskIndex].completed = completed;

    res.status(200).json({
      success: true,
      task: tasks[taskIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update task'
    });
  }
});

/**
 * DELETE /api/tasks/:id - Delete a task
 */
router.delete('/:id', (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    
    const taskIndex = tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
      res.status(404).json({
        success: false,
        error: 'Task not found'
      });
      return;
    }

    tasks.splice(taskIndex, 1);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete task'
    });
  }
});

export default router;