export const getHostname = (fullUrl: string) => {
  try {
    const newUrl = new URL(`https://${fullUrl}`);

    return newUrl.hostname;
  } catch (_error) {
    return null;
  }
};
