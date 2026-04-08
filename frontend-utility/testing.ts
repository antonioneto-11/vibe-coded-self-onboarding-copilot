import {tick} from 'svelte';

export const renderDelay = async (): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 100));

  await tick();
};
