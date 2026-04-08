import {getElementById} from 'Utility/document';

export const scrollElementIntoView = (elementId: string): void => {
  const elem = getElementById(elementId);

  if (elem) elem.scrollIntoView({behavior: 'smooth', block: 'start'});
};
