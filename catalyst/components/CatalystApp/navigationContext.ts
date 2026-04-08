import {getContext, setContext} from 'svelte';

const NAVIGATION_CONTEXT_KEY = 'navigationContext';

export interface NavigationContext {
  replaceState: (url: string | URL) => void;
  pushState: (url: string | URL) => void;
}

const defaultNavigationContext: NavigationContext = {
  replaceState: url => window.history.replaceState({}, '', url),
  pushState: url => window.history.pushState({}, '', url),
};

export function setNavigationContext(
  overrides?: Partial<NavigationContext>
): void {
  setContext<NavigationContext>(NAVIGATION_CONTEXT_KEY, {
    ...defaultNavigationContext,
    ...overrides,
  });
}

export function getNavigationContext(): NavigationContext {
  return (
    getContext<NavigationContext>(NAVIGATION_CONTEXT_KEY) ??
    defaultNavigationContext
  );
}
