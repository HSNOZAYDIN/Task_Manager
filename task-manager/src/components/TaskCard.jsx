import { useState } from 'react';
import { PRIORITY_LABELS, STATUS_LABELS } from '../interfaces/Task';

const PRIORITY_STYLES = {
  low: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-red-100 text-red-700',
};

const STATUS_DOT = {
  todo: 'bg-gray-400',
  'in-progress': 'bg-amber-400',
  done: 'bg-emerald-500',
};

export const TaskCard = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="bg-card rounded-2xl p-5 border border-ink/8 hover:border-ink/20 transition-all animate-fade-up group">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-xs font-display font-semibold px-2.5 py-0.5 rounded-full ${PRIORITY_STYLES[task.priority]}`}>
            {PRIORITY_LABELS[task.priority]}
          </span>
          <button
            onClick={() => onToggleStatus(task.id)}
            className="flex items-center gap-1.5 text-xs text-muted hover:text-ink transition-colors"
          >
            <span className={`w-2 h-2 rounded-full ${STATUS_DOT[task.status]}`} />
            {STATUS_LABELS[task.status]}
          </button>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg hover:bg-ink/8 text-muted hover:text-ink transition-all"
            title="Düzenle"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          {showConfirm ? (
            <div className="flex items-center gap-1">
              <button
                onClick={() => onDelete(task.id)}
                className="text-xs px-2 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Sil
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="text-xs px-2 py-1 bg-ink/10 rounded-lg hover:bg-ink/20 transition-colors"
              >
                İptal
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowConfirm(true)}
              className="p-1.5 rounded-lg hover:bg-red-50 text-muted hover:text-red-500 transition-all"
              title="Sil"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14H6L5 6" />
                <path d="M10 11v6M14 11v6" />
                <path d="M9 6V4h6v2" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Title */}
      <h3
        className={`font-display font-semibold text-base leading-snug mb-1.5 ${
          task.status === 'done' ? 'line-through text-muted' : 'text-ink'
        }`}
      >
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-muted leading-relaxed line-clamp-2">{task.description}</p>
      )}

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-ink/8 flex items-center justify-between">
        <span className="text-xs text-muted/70">
          {new Date(task.createdAt).toLocaleDateString('tr-TR', {
            day: 'numeric', month: 'short',
          })}
        </span>
        {task.dueDate && (
          <span className="text-xs text-muted bg-ink/5 px-2 py-0.5 rounded-full">
            📅 {new Date(task.dueDate).toLocaleDateString('tr-TR')}
          </span>
        )}
      </div>
    </div>
  );
};
