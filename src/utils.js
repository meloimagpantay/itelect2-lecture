// utils.js - ES6+ utility functions (GT3)

// formatDate(date) - template literal + toLocaleDateString()
// formatDate(new Date("2026-07-22")) -> "Due: 7/22/2026"
export const formatDate = (date) => `Due: ${date.toLocaleDateString()}`;

// validateTask(task) - destructure { title, dueDate } with a default {}
// Returns true only if both exist. validateTask() -> false
export const validateTask = ({ title, dueDate } = {}) =>
  Boolean(title && dueDate);

// mergeTaskUpdate(original, ...updates) - rest operator;
// later updates override original
export const mergeTaskUpdate = (original, ...updates) =>
  updates.reduce((merged, update) => ({ ...merged, ...update }), { ...original });
