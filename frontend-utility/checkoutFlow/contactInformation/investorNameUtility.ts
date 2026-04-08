export function firstName(name: string) {
  return name === 'Unregistered' ? '' : name;
}

export function lastName(name: string) {
  return name === 'Guest' ? '' : name;
}
