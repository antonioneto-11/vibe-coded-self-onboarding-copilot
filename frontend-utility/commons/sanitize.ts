export const sanitize = (s: string) => {
  return s.replace(/[^\w\s @._+-]/gi, '');
};

export const sanitizeFileName = (filename: string): string => {
  return filename.replace(
    new RegExp(/[&$+,/:;=?@<>[\]{}|\\^~%'!# ]/, 'g'),
    '_'
  );
};
