import {getDocument} from './document';

export const handleClickOutside = (
  node: HTMLElement,
  callback: (event: Event) => void
) => {
  const document = getDocument();
  const handleClick = (event: Event) => {
    if (!event.target) return;
    const target = event.target as HTMLElement;
    if (document.contains(node) && !node?.contains(target)) {
      callback(event);
    }
  };

  document.addEventListener('click', handleClick, true);
  return {
    destroy() {
      document.removeEventListener('click', handleClick, true);
    },
  };
};
