import { useState, useCallback } from 'react';
import { STATUS } from '../interfaces/Task';

const STORAGE_KEY = 'task_manager_tasks';

const loadTasks = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : getSampleTasks();
  } catch {
    return getSampleTasks();
  }
};

const getSampleTasks = () => [
  {
    id: '1',
    title: 'React projesini kur',
    description: 'Vite + React + Tailwind kurulumu yap',
    priority: 'high',
    status: 'done',
    createdAt: new Date().toISOString(),
    dueDate: '',
  },
  {
    id: '2',
    title: 'Component yapısını oluştur',
    description: 'Components, Pages, Interfaces klasörlerini hazırla',
    priority: 'medium',
    status: 'in-progress',
    createdAt: new Date().toISOString(),
    dueDate: '',
  },
  {
    id: '3',
    title: 'CRUD işlemlerini yaz',
    description: 'Ekle, listele, güncelle, sil fonksiyonlarını implement et',
    priority: 'high',
    status: 'todo',
    createdAt: new Date().toISOString(),
    dueDate: '',
  },
];

const saveTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const useTaskStore = () => {
  const [tasks, setTasks] = useState(loadTasks);

  // CREATE — Ekle
  const addTask = useCallback((taskData) => {
    const newTask = {
      id: Date.now().toString(),
      status: STATUS.TODO,
      createdAt: new Date().toISOString(),
      ...taskData,
    };
    setTasks((prev) => {
      const updated = [newTask, ...prev];
      saveTasks(updated);
      return updated;
    });
    return newTask;
  }, []);

  // READ — Listele (filtre destekli)
  const getTasks = useCallback(
    (filter = {}) => {
      return tasks.filter((task) => {
        if (filter.status && task.status !== filter.status) return false;
        if (filter.priority && task.priority !== filter.priority) return false;
        if (filter.search) {
          const q = filter.search.toLowerCase();
          return (
            task.title.toLowerCase().includes(q) ||
            task.description.toLowerCase().includes(q)
          );
        }
        return true;
      });
    },
    [tasks]
  );

  // UPDATE — Güncelle
  const updateTask = useCallback((id, updates) => {
    setTasks((prev) => {
      const updated = prev.map((t) => (t.id === id ? { ...t, ...updates } : t));
      saveTasks(updated);
      return updated;
    });
  }, []);

  // DELETE — Sil
  const deleteTask = useCallback((id) => {
    setTasks((prev) => {
      const updated = prev.filter((t) => t.id !== id);
      saveTasks(updated);
      return updated;
    });
  }, []);

  const toggleStatus = useCallback((id) => {
    setTasks((prev) => {
      const updated = prev.map((t) => {
        if (t.id !== id) return t;
        const next =
          t.status === 'todo'
            ? 'in-progress'
            : t.status === 'in-progress'
            ? 'done'
            : 'todo';
        return { ...t, status: next };
      });
      saveTasks(updated);
      return updated;
    });
  }, []);

  const stats = {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === 'todo').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    done: tasks.filter((t) => t.status === 'done').length,
  };

  return { tasks, addTask, getTasks, updateTask, deleteTask, toggleStatus, stats };
};
