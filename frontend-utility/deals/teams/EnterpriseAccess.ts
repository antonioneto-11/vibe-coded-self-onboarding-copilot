export const addPrefixToScope = (scopes: string, prefix: string): string[] =>
  scopes.split(',').map(item => `${prefix}.${item}`);

export const flatten = (arr: Array<Array<string>>): Array<string> =>
  arr.reduce((acc, val) => acc.concat(val), []);

export const getScopesByPrefix = (scopes: string[], prefix: string): string =>
  scopes
    .map(item => item.split('.'))
    .map(item => [item.pop(), item.join('.')])
    .filter(item => item[1] === prefix)
    .map(item => item[0])
    .sort()
    .join(',');
