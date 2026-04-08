export const reloadPageAfterDelay = (delay = 1000) => {
  setTimeout(() => window.location.reload(), delay);
};
