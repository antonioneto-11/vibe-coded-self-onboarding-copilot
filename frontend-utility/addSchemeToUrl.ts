export const addSchemeToUrl = (url: string): string => {
  if (!url) return null;

  try {
    const urlObject = new URL(url);

    if (urlObject.protocol !== 'https:') {
      return `https://${
        urlObject.hostname + urlObject.pathname + urlObject.search
      }`;
    }
    return url;
  } catch (_error) {
    return `https://${url}`;
  }
};
