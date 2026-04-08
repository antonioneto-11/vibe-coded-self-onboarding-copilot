export type AccessibilityClick = (
  node: Node,
  clickHandler: (e?: MouseEvent | KeyboardEvent) => void
) => {
  /** Called by Svelte internally when `node` is destroyed */
  destroy: () => void;
};

export const accessibilityClick: AccessibilityClick = (node, clickHandler) => {
  const keydownWrapper = (e: KeyboardEvent): void => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      clickHandler(e);
    }
  };

  node.addEventListener('keydown', keydownWrapper, false);
  node.addEventListener('click', clickHandler, false);
  if (node.nodeType === Node.ELEMENT_NODE) {
    const elem = node as HTMLElement;
    elem.setAttribute('role', 'button');
    elem.setAttribute('tabindex', '0');
  }

  return {
    destroy() {
      node.removeEventListener('keydown', keydownWrapper);
      node.removeEventListener('click', clickHandler);
    },
  };
};
