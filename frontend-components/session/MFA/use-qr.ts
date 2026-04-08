import encodeQR from 'qr';
import type {ActionReturn} from 'svelte/action';

export function useQr(node: HTMLElement, text: string): ActionReturn<string> {
  const render = (value: string) => {
    node.innerHTML = encodeQR(value, 'svg');
  };

  render(text);

  return {
    update(newText: string) {
      render(newText);
    },
    destroy() {
      node.innerHTML = '';
    },
  };
}
