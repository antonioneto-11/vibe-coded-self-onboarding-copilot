export const maskEmail = (email: string): string => {
  const domainStart = email.indexOf('@');

  if (domainStart < 0) return null;

  return (
    email.substring(0, 1) +
    '*'.repeat(domainStart - 1) +
    email.substring(domainStart)
  );
};
