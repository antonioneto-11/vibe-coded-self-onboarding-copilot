// PROTOTYPE ONLY — shared state for the onboarding prototype shell
import {writable} from 'svelte/store';

export const annotationsVisible = writable(false);
export const hubAnimationPlayed = writable(false);
export const stripeConnectComplete = writable(false); // PROTOTYPE ONLY
export const bacComplete = writable(false); // PROTOTYPE ONLY
export const bipComplete = writable(false); // PROTOTYPE ONLY
export const offeringConfigComplete = writable(false); // PROTOTYPE ONLY
export const showCompanySpotlight = writable(false); // PROTOTYPE ONLY

// PROTOTYPE ONLY — set when issuer uploads AOI on Screen 2; consumed by Screen 3
export const aoiUploaded = writable(false);
export const aoiExtractedData = writable({
  entityName:      'Acme Corp',
  entityType:      'C-Corp',
  state:           'Delaware',
  dateIncorporated: 'March 14, 2021',
  registeredAgent: 'Corporation Service Co.',
});

export type ThemeNumber = 1 | 2 | 3 | 4;

export type AnnotationEntry = {
  solution: string;
  /** Matrix rank number, or 'N/A' if unranked */
  rank: number | 'N/A';
  theme: ThemeNumber;
  complexity: 'Low' | 'Medium' | 'High';
  /** Mark true for 🧪 solutions currently in beta */
  beta?: boolean;
  /** The specific pain point(s) this solution eliminates */
  painPoints?: string;
  /** Why this information is collected / surfaced at this specific moment in the flow */
  rationale?: string;
};
