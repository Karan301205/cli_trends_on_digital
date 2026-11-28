/** "we provide best services" → "We provide best services" */
export const capFirst = (text = '') => (text ? text.charAt(0).toUpperCase() + text.slice(1) : text);

/** Two-digit index: 0 → "01" */
export const pad = (n) => String(n + 1).padStart(2, '0');
