// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function dispatchWindowEvent(eventName: string, detail: any = {}) {
  const event = new CustomEvent(eventName, {
    detail,
  });
  window.dispatchEvent(event);
}
