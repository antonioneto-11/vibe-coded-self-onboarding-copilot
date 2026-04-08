import type {GonObject} from '../types/gon';
import {get} from 'svelte/store';
import {
  embeddedWebComponent,
  webComponentRoot,
} from 'Store/embedded/embeddedFlowStore';
import authManager from 'Utility/authManager';
import {sveltekitContext, API_HOST_V2_URL} from 'Store/sveltekit/store';
import {environmentVariables} from 'Store/environment';

const apiSvelteKitContent = (id: string) => {
  return get(sveltekitContext) && id === 'SVELTE_APP_API_HOST';
};

export const getElementById = (id: string): HTMLElement => {
  return getDocument().querySelector(`#${CSS.escape(id)}`);
};

export const getDocument = (): HTMLElement | Document => {
  return get(embeddedWebComponent) ? get(webComponentRoot) : document;
};

export const getDocumentElement = (): HTMLElement => {
  return get(embeddedWebComponent)
    ? get(webComponentRoot)
    : document.documentElement;
};

export const getElementByQuerySelector = (selector: string): HTMLElement => {
  return getDocument().querySelector(selector);
};

export const getEnvironmentVariable = (id: string): string => {
  if (apiSvelteKitContent(id) && window?.gon === undefined) {
    return API_HOST_V2_URL;
  } else if (get(environmentVariables) && window?.gon === undefined) {
    return get(environmentVariables)[id];
  } else {
    if (window?.gon === undefined) return '';

    return (window?.gon as GonObject)[id] as string;
  }
};

export const getCurrentUserId = (): number => {
  if (get(embeddedWebComponent) || get(sveltekitContext)) {
    const token = authManager.getCurrentAccessToken();

    // TODO: Add token validation check
    if (!token) {
      return null;
    }

    return token.owner_id;
  } else {
    return Number(getEnvironmentVariable('current_user_id'));
  }
};

export const getWrapperElement = (): HTMLElement | Window => {
  return get(embeddedWebComponent) ? get(webComponentRoot) : window;
};

export const getElementWidth = (): number => {
  return get(embeddedWebComponent)
    ? get(webComponentRoot).clientWidth
    : window.innerWidth;
};
