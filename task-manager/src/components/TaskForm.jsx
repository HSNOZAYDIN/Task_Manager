import { useState, useEffect } from 'react';
import { PRIORITY, PRIORITY_LABELS } from '../interfaces/Task';

const EMPTY_FORM = {
  title: '',
  description: '',
  priority: PRIORITY.MEDIUM,
  dueDate: '',
};

export const TaskForm = ({ onSubmit, onCancel, initialData = null }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const isEditing = !!initialData;

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || '',
        description: initialData.description || '',
        priority: initialData.priority || PRIORITY.MEDIUM,
        dueDate: initialData.dueDate || '',
      });
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Başlık zorunludur.';
    if (form.title.trim().length > 80) errs.title = 'Başlık en fazla 80 karakter olabilir.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({ ...form, title: form.title.trim(), description: form.description.trim() });
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-ink/40 backdrop-blur-sm">
      <div className="bg-paper w-full max-w-md rounded-3xl shadow-2xl p-6 animate-fade-up">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-xl text-ink">
            {isEditing ? 'Görevi Düzenle' : 'Yeni Görev'}
          </h2>
          <button onClick={onCancel} className="p-2 rounded-xl hover:bg-ink/8 text-muted transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Başlık */}
          <div>
            <label className="block text-xs font-display font-semibold text-muted uppercase tracking-wider mb-1.5">
              Başlık *
            </label>
            <input
              className={`input-base ${errors.title ? 'border-red-400 ring-1 ring-red-200' : ''}`}
              placeholder="Görev başlığı..."
              value={form.title}
              onChange={set('title')}
            />
            {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
          </div>

          {/* Açıklama */}
          <div>
            <label className="block text-xs font-display font-semibold text-muted uppercase tracking-wider mb-1.5">
              Açıklama
            </label>
            <textarea
              className="input-base resize-none"
              rows={3}
              placeholder="Detaylar..."
              value={form.description}
              onChange={set('description')}
            />
          </div>

          {/* Öncelik & Bitiş */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-display font-semibold text-muted uppercase tracking-wider mb-1.5">
                Öncelik
              </label>
              <select className="input-base" value={form.priority} onChange={set('priority')}>
                {Object.entries(PRIORITY_LABELS).map(([val, label]) => (
                  <option key={val} value={val}>{label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-display font-semibold text-muted uppercase tracking-wider mb-1.5">
                Bitiş Tarihi
              </label>
              <input
                type="date"
                className="input-base"
                value={form.dueDate}
                onChange={set('dueDate')}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-1">
            <button type="button" onClick={onCancel} className="btn-ghost flex-1">
              İptal
            </button>
            <button type="submit" className="btn-primary flex-1">
              {isEditing ? 'Güncelle' : 'Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
