export type BadgeSemantic =
  | 'brand'
  | 'error'
  | 'info'
  | 'neutral'
  | 'success'
  | 'warning';

export type BadgeConfig = {label: string; semantic: BadgeSemantic};

export const statusBadge: Record<string, BadgeConfig> = {
  draft: {label: 'Draft', semantic: 'warning'},
  active: {label: 'Active', semantic: 'info'},
  processing: {label: 'Processing', semantic: 'brand'},
  completed: {label: 'Completed', semantic: 'success'},
  cancelled: {label: 'Cancelled', semantic: 'neutral'},
};

export const paymentBadge: Record<string, BadgeConfig> = {
  pending: {label: 'Pending', semantic: 'neutral'},
  ready: {label: 'Ready', semantic: 'info'},
  processing: {label: 'Processing', semantic: 'brand'},
  posted: {label: 'Posted', semantic: 'success'},
  succeeded: {label: 'Paid', semantic: 'success'},
  failed: {label: 'Failed', semantic: 'error'},
  returned: {label: 'Returned', semantic: 'error'},
  cancelled: {label: 'Cancelled', semantic: 'neutral'},
  offline: {label: 'Offline', semantic: 'warning'},
};

export const formatCurrency = (cents: number, currency = 'USD'): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(cents / 100);

export const formatDate = (dateStr: string | null): string => {
  if (!dateStr) return '\u2014';
  const normalized = dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00`;
  return new Date(normalized).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};
