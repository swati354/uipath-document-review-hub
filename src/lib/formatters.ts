/**
 * Utility functions for formatting data display in tables and UI elements
 */
/**
 * Format any value for display in a table cell.
 * Handles objects, arrays, dates, nulls, etc. for human readability.
 */
export function formatCellValue(value: unknown): string {
  // Null/undefined
  if (value === null || value === undefined) {
    return '-';
  }
  // Arrays - join with commas or show count
  if (Array.isArray(value)) {
    if (value.length === 0) return '-';
    if (value.length <= 3) return value.map(v => formatCellValue(v)).join(', ');
    return `${value.length} items`;
  }
  // Objects - extract display value
  if (typeof value === 'object') {
    // Common patterns for "display name" fields
    const obj = value as Record<string, unknown>;
    if ('displayName' in obj) return String(obj.displayName);
    if ('name' in obj) return String(obj.name);
    if ('title' in obj) return String(obj.title);
    if ('label' in obj) return String(obj.label);
    if ('value' in obj) return String(obj.value);
    if ('id' in obj && Object.keys(obj).length === 1) return String(obj.id);
    // Date objects
    if (value instanceof Date) {
      return value.toLocaleDateString();
    }
    // Fallback: show truncated JSON or "Complex data"
    const json = JSON.stringify(obj);
    return json.length > 50 ? 'Complex data' : json;
  }
  // Booleans
  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No';
  }
  // Dates as strings (ISO format)
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    try {
      return new Date(value).toLocaleDateString();
    } catch {
      // If date parsing fails, fall through to string handling
    }
  }
  // Everything else - convert to string
  return String(value);
}
/**
 * Convert camelCase field names to Title Case for display
 */
export function formatColumnName(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
}
/**
 * Detect content type from file path or MIME type
 */
export function getContentType(path: string, mimeType?: string): 'image' | 'pdf' | 'text' | 'unknown' {
  const extension = path.split('.').pop()?.toLowerCase();
  // Check MIME type first if available
  if (mimeType) {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType === 'application/pdf') return 'pdf';
    if (mimeType.startsWith('text/')) return 'text';
  }
  // Fall back to extension
  const imageExts = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp'];
  const textExts = ['txt', 'md', 'json', 'xml', 'csv', 'log'];
  if (imageExts.includes(extension || '')) return 'image';
  if (extension === 'pdf') return 'pdf';
  if (textExts.includes(extension || '')) return 'text';
  return 'unknown';
}