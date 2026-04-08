export const truncateText = (field: string, limit = 120): string => {
  return field.length > limit ? `${field.substring(0, limit)}...` : field;
};
