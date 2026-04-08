import {writable} from 'svelte/store';

const createMenuAvailabilityStore = () => {
  const {set, subscribe} = writable<boolean>();

  const initialize = (isAvailable: boolean) => {
    set(isAvailable);
  };

  return {
    initialize,
    subscribe,
  };
};

export const isMenuAvailable = createMenuAvailabilityStore();
