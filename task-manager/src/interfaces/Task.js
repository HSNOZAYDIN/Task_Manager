/**
 * @typedef {'low' | 'medium' | 'high'} Priority
 * @typedef {'todo' | 'in-progress' | 'done'} Status
 *
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {Priority} priority
 * @property {Status} status
 * @property {string} createdAt
 * @property {string} [dueDate]
 */

export const PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
};

export const STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in-progress',
  DONE: 'done',
};

export const PRIORITY_LABELS = {
  low: 'Düşük',
  medium: 'Orta',
  high: 'Yüksek',
};

export const STATUS_LABELS = {
  todo: 'Yapılacak',
  'in-progress': 'Devam Ediyor',
  done: 'Tamamlandı',
};
