const characters =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export const generateRandomString = (stringLength: number) => {
  let result = '';
  const charactersLength = characters.length;
  for (let idx = 0; idx < stringLength; idx++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
};
