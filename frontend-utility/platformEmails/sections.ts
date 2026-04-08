import {writable} from 'svelte/store';
import {getElementById} from 'Utility/document';

export type Section = {
  label: string;
  sectionId: string;
};

export const intersectedSection = writable<string>(null);

export const overallSections: Section[] = [
  {
    label: 'Set domain',
    sectionId: 'set-domain',
  },
  {
    label: 'Investment emails',
    sectionId: 'investment-emails',
  },
  {
    label: 'Restricted customization emails',
    sectionId: 'restricted-emails',
  },
  {
    label: 'Campaign updates',
    sectionId: 'campaign-updates',
  },
];

type IntersectionState = {
  isVisible: boolean;
  ratio: number;
};

export const processObservedEntries = (
  entries: IntersectionObserverEntry[],
  state: Map<string, IntersectionState>
): void => {
  if (entries.length > 0) {
    for (const entry of entries) {
      state.set(entry.target.id, {
        isVisible: entry.isIntersecting,
        ratio: entry.intersectionRatio,
      });
    }
    intersectedSection.update(() => {
      let maxKey = null;
      let maxRatio = 0;

      for (const [key, value] of state.entries()) {
        if (value.isVisible && value.ratio > maxRatio) {
          maxRatio = value.ratio;
          maxKey = key;
        }
      }

      return maxKey;
    });
  }
};

export type ObserverOptions = {
  root: Element | Document | null;
  offsetTop: number;
  offsetBottom: number;
  threshold: number | number[];
};

export const createObserver = (
  sections: Section[],
  callback: (
    entries: IntersectionObserverEntry[],
    state: Map<string, IntersectionState>
  ) => void,
  options: Partial<ObserverOptions> = {}
) => {
  const defaultOptions: ObserverOptions = {
    root: null,
    offsetTop: 0,
    offsetBottom: 0,
    threshold: 0,
  };

  const mergedOptions = {...defaultOptions, ...options};
  const elements: Array<Element> = [];

  sections.forEach(section => {
    const element = getElementById(section.sectionId);

    if (element) {
      elements.push(element);
    }
  });

  const state = new Map<string, IntersectionState>();
  const observer = new IntersectionObserver(
    entries => callback(entries, state),
    {
      root: mergedOptions.root,
      rootMargin: `${mergedOptions.offsetTop}px 0px ${mergedOptions.offsetBottom}px 0px`,
      threshold: mergedOptions.threshold,
    }
  );

  elements.forEach(element => {
    observer.observe(element);
  });

  return observer;
};
