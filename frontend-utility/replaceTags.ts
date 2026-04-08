export const replaceTags = (tag: RegExp, content: string, value: string) =>
  content.replace(tag, value);
