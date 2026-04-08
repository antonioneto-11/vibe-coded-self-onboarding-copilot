import type {SvelteComponent} from 'svelte';

export type TabItem = {
  label: string;
  alertCount?: number;
  content: typeof SvelteComponent;
};
