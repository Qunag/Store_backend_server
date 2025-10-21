// shared/utils/date.util.ts
export const formatDate = (date: Date): string =>
  date.toISOString().split('T')[0];
export const parseDate = (dateString: string): Date => new Date(dateString);
