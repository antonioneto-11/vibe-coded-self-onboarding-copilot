export const openLinksInNewTab = (text: string): string | void => {
  if (text) {
    const regex = /<a([^>]+)>/g;
    return text.replace(
      regex,
      '<a$1 target="_blank" rel="noopener noreferrer">'
    );
  }
};
