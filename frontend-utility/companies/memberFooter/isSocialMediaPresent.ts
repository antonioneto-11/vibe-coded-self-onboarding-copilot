export const isSocialMediaPresent = (socialMedia: Object) => {
  for (const property in socialMedia) {
    if (socialMedia[property]) {
      return true;
    }
  }
  return false;
};
