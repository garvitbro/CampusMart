/**
 * Convert a date to relative time string ("2 hours ago", "3 days ago")
 */
export function timeAgo(dateString) {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now - date) / 1000);

  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
    }
  }

  return 'Just now';
}

/**
 * Format price with ₹ symbol
 */
export function formatPrice(price) {
  const num = parseFloat(price);
  if (isNaN(num)) return '₹0';
  return `₹${num.toLocaleString('en-IN')}`;
}

/**
 * Check if item is a "hot deal" (under ₹500)
 */
export function isHotDeal(price) {
  return parseFloat(price) < 500;
}

/**
 * Get condition badge CSS class
 */
export function getConditionClass(condition) {
  switch (condition) {
    case 'New': return 'badge-new';
    case 'Like New': return 'badge-like-new';
    case 'Good': return 'badge-good';
    case 'Fair': return 'badge-fair';
    default: return 'bg-gray-100 text-gray-600';
  }
}

/**
 * Get category icon emoji
 */
export function getCategoryIcon(category) {
  const icons = {
    Books: '📚',
    Electronics: '💻',
    Furniture: '🪑',
    Cycles: '🚲',
    Clothing: '👕',
    Stationery: '✏️',
    Other: '📦',
  };
  return icons[category] || '📦';
}

/**
 * Truncate text to maxLength
 */
export function truncate(text, maxLength = 80) {
  if (!text) return '';
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
}

/**
 * Get error message from API error
 */
export function getErrorMessage(error) {
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  return error.message || 'Something went wrong';
}

/**
 * Categories list
 */
export const CATEGORIES = [
  'Books', 'Electronics', 'Furniture', 'Cycles', 'Clothing', 'Stationery', 'Other'
];

/**
 * Conditions list
 */
export const CONDITIONS = ['New', 'Like New', 'Good', 'Fair'];
