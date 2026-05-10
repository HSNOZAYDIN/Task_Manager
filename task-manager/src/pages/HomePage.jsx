import { useState } from 'react';
import { useTaskStore } from '../components/useTaskStore';
import { TaskCard } from '../components/TaskCard';
import { FilterBar } from '../components/FilterBar';
import { StatCard } from '../components/StatCard';
import { TaskForm } from '../components/TaskForm';
import { STATUS } from '../interfaces/Task';

export const HomePage = () => {
  const { getTasks, addTask, updateTask, deleteTask, toggleStatus, stats } = useTaskStore();

  const [filter, setFilter] = useState({ search: '', status: '', priority: '' });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const tasks = getTasks(filter);

  const todoTasks = tasks.filter((task) => task.status === STATUS.TODO);
  const inProgressTasks = tasks.filter((task) => task.status === STATUS.IN_PROGRESS);
  const doneTasks = tasks.filter((task) => task.status === STATUS.DONE);

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Üst Kısım ve İstatistikler */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-3xl font-display font-bold">Görev Yöneticisi</h1>
        <button onClick={() => setIsFormOpen(true)} className="btn-primary">
          + Yeni Görev
        </button>
      </div>

      {/* İstatistik Kartları */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Toplam" value={stats.total} color="text-ink" />
        <StatCard label="Yapılacak" value={stats.todo} color="text-gray-500" />
        <StatCard label="Devam Eden" value={stats.inProgress} color="text-amber-500" />
        <StatCard label="Tamamlanan" value={stats.done} color="text-emerald-500" />
      </div>

      {/* Filtre Çubuğu */}
      <FilterBar filter={filter} onChange={setFilter} />

      {/* Görev Sütunları (Kanban Board Görünümü) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* 1. Yapılacaklar Sütunu */}
        <div className="space-y-4">
          <h2 className="font-semibold text-lg border-b border-ink/10 pb-2 flex items-center justify-between">
            Yapılacaklar <span className="bg-ink/10 px-2 py-0.5 rounded-full text-sm">{todoTasks.length}</span>
          </h2>
          {todoTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={deleteTask}
              onToggleStatus={toggleStatus}
            />
          ))}
        </div>

        {/* 2. Devam Edenler Sütunu */}
        <div className="space-y-4">
          <h2 className="font-semibold text-lg border-b border-ink/10 pb-2 flex items-center justify-between">
            Devam Ediyor <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full text-sm">{inProgressTasks.length}</span>
          </h2>
          {inProgressTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={deleteTask}
              onToggleStatus={toggleStatus}
            />
          ))}
        </div>

        {/* 3. Tamamlananlar Sütunu */}
        <div className="space-y-4">
          <h2 className="font-semibold text-lg border-b border-ink/10 pb-2 flex items-center justify-between">
            Tamamlandı <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-sm">{doneTasks.length}</span>
          </h2>
          {doneTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={deleteTask}
              onToggleStatus={toggleStatus}
            />
          ))}
        </div>

      </div>

      {/* Modal / Form */}
      {isFormOpen && (
        <TaskForm
          initialData={editingTask}
          onSubmit={handleSaveTask}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
};