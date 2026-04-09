// PROTOTYPE ONLY — shared state for the onboarding prototype shell
import {writable} from 'svelte/store';

export const annotationsVisible = writable(false);
export const hubAnimationPlayed = writable(false);
export const stripeConnectComplete = writable(false); // PROTOTYPE ONLY

export type ThemeNumber = 1 | 2 | 3 | 4;

export type AnnotationEntry = {
  solution: string;
  /** Matrix rank number, or 'N/A' if unranked */
  rank: number | 'N/A';
  theme: ThemeNumber;
  complexity: 'Low' | 'Medium' | 'High';
  /** Mark true for 🧪 solutions currently in beta */
  beta?: boolean;
};
