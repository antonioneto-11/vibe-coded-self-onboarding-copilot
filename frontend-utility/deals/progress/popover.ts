import {writable} from 'svelte/store';
import {tick} from 'svelte';

export function usePopover() {
  const {subscribe, set, update} = writable(null);
  let popoverTimer = null;

  const handleMouseEnter = async (event: CustomEvent): Promise<void> => {
    if (popoverTimer) {
      clearTimeout(popoverTimer);
      popoverTimer = null;
      update(() => {
        return null;
      });
    }

    await tick(); // allow popover event to change and update DOM

    update(() => {
      return event;
    });
  };

  const handleMouseLeave = (): void => {
    update((popoverEvent: CustomEvent) => {
      const delay = popoverEvent?.detail?.props?.action ? 2000 : 0;

      popoverTimer = setTimeout(() => {
        set(null);
      }, delay);

      return popoverEvent;
    });
  };

  const clearPopoverTimeout = (): void => {
    clearTimeout(popoverTimer);
  };

  return {
    subscribe,
    handleMouseEnter,
    handleMouseLeave,
    clearPopoverTimeout,
  };
}
