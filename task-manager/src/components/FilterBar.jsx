import { STATUS_LABELS, PRIORITY_LABELS } from '../interfaces/Task';

const ALL_STATUSES = [['', 'Tümü'], ...Object.entries(STATUS_LABELS)];
const ALL_PRIORITIES = [['', 'Tümü'], ...Object.entries(PRIORITY_LABELS)];

export const FilterBar = ({ filter, onChange }) => {
  const set = (key) => (e) => onChange({ ...filter, [key]: e.target.value });

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <svg
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
        >
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          className="input-base pl-9"
          placeholder="Görev ara..."
          value={filter.search}
          onChange={set('search')}
        />
      </div>

      {/* Status Filter */}
      <select className="input-base sm:w-40" value={filter.status} onChange={set('status')}>
        {ALL_STATUSES.map(([val, label]) => (
          <option key={val} value={val}>{label}</option>
        ))}
      </select>

      {/* Priority Filter */}
      <select className="input-base sm:w-36" value={filter.priority} onChange={set('priority')}>
        {ALL_PRIORITIES.map(([val, label]) => (
          <option key={val} value={val}>{label}</option>
        ))}
      </select>
    </div>
  );
};
