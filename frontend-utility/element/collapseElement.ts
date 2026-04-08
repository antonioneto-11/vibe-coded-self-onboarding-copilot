import {debounce} from 'lodash';
import {writable} from 'svelte/store';
import type {Writable} from 'svelte/store';

export type NodeState = {open: boolean; allowClose: boolean; clicked?: boolean};

type ElementStateStore = Writable<NodeState> & {
  /** Set the state to be closed */
  close: () => void;
  /** Set the state to be open and allowing close */
  open: () => void;
  /** Set the state to block closing */
  blockClose: () => void;
  /** Sets the state to allow closing */
  allowClose: () => void;
};

export type CollapseElement = {
  /** Store with the state of the element. */
  elementState: ElementStateStore;
  /** Action function to be used with the `use` directive on an element you wish to control collapsing. */
  collapseElement: (
    node: Node,
    valid: boolean
  ) => {
    /** Called by Svelte internally when the value given for valid is updated */
    update: (newValid: boolean) => void;
    /** Called by Svelte internally when `node` is destroyed */
    destroy: () => void;
  };
  /** Will set the `elementState` to be opened again, the next click outside will collapse the element again */
  openElement: () => void;
};

const createElementState = (): ElementStateStore => {
  const elementState = writable<NodeState>({
    open: true,
    allowClose: true,
  });

  const close = () => {
    elementState.set({open: false, allowClose: false});
  };

  const open = () => {
    elementState.set({open: true, allowClose: true});
  };

  const blockClose = () => {
    elementState.update(val => ({...val, allowClose: false}));
  };

  const allowClose = () => {
    elementState.update(val => ({...val, allowClose: true}));
  };

  return {
    ...elementState,
    blockClose,
    allowClose,
    close,
    open,
  };
};

export const createCollapsingElement = (
  collapseCallback: Function
): CollapseElement => {
  const elementState = createElementState();

  const collapseElement = (node: Node, valid: boolean) => {
    let state: NodeState;

    const unsub = elementState.subscribe(val => {
      state = val;
    });

    const handleClick = event => {
      const path = event.composedPath ? event.composedPath() : event.path || [];
      const isOutside = !path.includes(node);
      if (isOutside) {
        elementState.allowClose();
        collapse();
      } else {
        elementState.blockClose();
      }
    };

    const collapse = () => {
      if (state.allowClose && valid) {
        elementState.close();
        collapseCallback();
      }
    };

    const debouncedCollapse = debounce(collapse, 200);

    const nodeFocusInHandler = (): void => {
      elementState.blockClose();
    };

    const nodeFocusOutHandler = (): void => {
      elementState.allowClose();
      debouncedCollapse();
    };

    // when a click occurs outside of the node closing is allowed, otherwise blocked
    document.addEventListener('click', handleClick, true);
    // when the element is focused into we need to block closing
    node.addEventListener('focusin', nodeFocusInHandler);
    // when the element is focused out we debounce collapse to allow a focusin event to block it
    node.addEventListener('focusout', nodeFocusOutHandler);

    return {
      update(newValid: boolean) {
        valid = newValid;
      },
      destroy() {
        unsub();
        debouncedCollapse.cancel();
        document.removeEventListener('click', handleClick, true);
        node.removeEventListener('focusin', nodeFocusInHandler);
        node.removeEventListener('focusout', nodeFocusOutHandler);
      },
    };
  };

  const openElement = () => {
    elementState.open();
  };

  return {
    elementState,
    collapseElement,
    openElement,
  };
};
