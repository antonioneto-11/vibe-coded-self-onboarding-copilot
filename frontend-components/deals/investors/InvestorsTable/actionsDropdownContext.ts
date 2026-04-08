import {getContext, setContext} from 'svelte';
import type {Readable} from 'svelte/store';

const KEY = Symbol('actions-dropdown');

export interface ActionsDropdownContext {
  /** Closes the parent dropdown menu */
  closeMenu: () => void;
  /** Readable store reflecting whether the menu is currently open */
  menuOpen: Readable<boolean>;
}

export function setActionsDropdownContext(ctx: ActionsDropdownContext): void {
  setContext(KEY, ctx);
}

export function getActionsDropdownContext(): ActionsDropdownContext {
  return getContext<ActionsDropdownContext>(KEY);
}
