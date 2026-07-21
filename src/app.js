// app.js - Main application entry point
import { formatDate, validateTask, mergeTaskUpdate } from './utils.js';

console.log('Server starting...');

// GT3: call each utility function with a sample input
console.log(formatDate(new Date('2026-07-22')));
// -> "Due: 7/22/2026"

console.log(validateTask());
// -> false

console.log(validateTask({ title: 'Finish GT3', dueDate: '2026-07-22' }));
// -> true

console.log(mergeTaskUpdate({ title: 'Old', priority: 'low' }, { title: 'New' }));
// -> { title: 'New', priority: 'low' }
