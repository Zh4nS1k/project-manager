export const validateLimitOffset = (limit = 20, offset = 0) => {
  if (limit < 1 || limit > 100) throw new Error('limit must be 1..100');
  if (offset < 0) throw new Error('offset must be >= 0');
  return { limit, offset };
};

export const toRegex = (q: string) => new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');