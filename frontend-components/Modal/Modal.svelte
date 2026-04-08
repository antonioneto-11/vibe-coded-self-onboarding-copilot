<!-- v1.0.0 -->
<script context="module" lang="ts">
  import type {SvelteComponentTyped} from 'svelte';

  /**
   * Create a Svelte component with props bound to it.
   */
  export function bind(
    Component: typeof SvelteComponentTyped,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    props: Record<string, any> = {}
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ): (options: any) => SvelteComponentTyped<any, any, any> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return function ModalComponent(options: any) {
      return new Component({
        ...options,
        props: {
          ...props,
          ...options.props,
        },
      });
    };
  }
</script>

<script lang="ts">
  import * as svelte from 'svelte';
  import {fade} from 'svelte/transition';
  import {createEventDispatcher} from 'svelte';

  import type {BlurParams, TransitionConfig} from 'svelte/transition';

  const dispatch = createEventDispatcher();

  const baseSetContext = svelte.setContext;

  /**
   * Svelte component to be shown as the modal
   * @type {Component | null}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let show: any = null;

  /**
   * Svelte context key to reference the simple modal context
   * @type {string}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let key: any = 'simple-modal';

  /**
   * Accessibility label of the modal
   * @see https://www.w3.org/TR/wai-aria-1.1/#aria-label
   * @type {string | null}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let ariaLabel: any = null;

  /**
   * Element ID holding the accessibility label of the modal
   * @see https://www.w3.org/TR/wai-aria-1.1/#aria-labelledby
   * @type {string | null}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let ariaLabelledBy: any = null;

  /**
   * Whether to show a close button or not
   * @type {Component | boolean}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let closeButton: any = true;

  /**
   * Whether to close the modal on hitting the escape key or not
   * @type {boolean}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let closeOnEsc: any = true;

  /**
   * Whether to close the modal upon an outside mouse click or not
   * @type {boolean}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let closeOnOuterClick: any = true;

  /**
   * CSS for styling the background element
   * @type {Record<string, string | number>}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let styleBg: any = {};

  /**
   * CSS for styling the window wrapper element
   * @type {Record<string, string | number>}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let styleWindowWrap: any = {};

  /**
   * CSS for styling the window element
   * @type {Record<string, string | number>}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let styleWindow: any = {};

  /**
   * CSS for styling the content element
   * @type {Record<string, string | number>}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let styleContent: any = {};

  /**
   * CSS for styling the close element
   * @type {Record<string, string | number>}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let styleCloseButton: any = {};

  /**
   * Class name for the background element
   * @type {string | null}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let classBg: any = null;

  /**
   * Class name for window wrapper element
   * @type {string | null}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let classWindowWrap: any = null;

  /**
   * Class name for window element
   * @type {string | null}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let classWindow: any = null;

  /**
   * Class name for content element
   * @type {string | null}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let classContent: any = null;

  /**
   * Class name for close element
   * @type {string | null}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let classCloseButton: any = null;

  /**
   * Do not apply default styles to the modal
   * @type {boolean}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let unstyled: any = false;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let setContext: (key: any, context: any) => void = baseSetContext;

  /**
   * Transition function for the background element
   * @see https://svelte.dev/docs#transition_fn
   */
  export let transitionBg: (
    node: Element,

    parameters: BlurParams
  ) => TransitionConfig = fade;

  /**
   * Parameters for the background element transition
   */
  export let transitionBgProps: BlurParams = {duration: 250};

  /**
   * Transition function for the window element
   * @see https://svelte.dev/docs#transition_fn
   */
  export let transitionWindow: (
    node: Element,

    parameters: BlurParams
  ) => TransitionConfig = transitionBg;

  /**
   * Parameters for the window element transition
   * @type {BlurParams}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let transitionWindowProps: any = transitionBgProps;

  /**
   * If `true` elements outside the modal can be focused
   * @type {boolean}
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let disableFocusTrap: any = false;

  const defaultState = {
    ariaLabel,
    ariaLabelledBy,
    closeButton,
    closeOnEsc,
    closeOnOuterClick,
    styleBg,
    styleWindowWrap,
    styleWindow,
    styleContent,
    styleCloseButton,
    classBg,
    classWindowWrap,
    classWindow,
    classContent,
    classCloseButton,
    transitionBg,
    transitionBgProps,
    transitionWindow,
    transitionWindowProps,
    disableFocusTrap,
    unstyled,
  };
  let state = {...defaultState};

  let Component = null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let modalWindow: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let scrollY: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let cssBg: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let cssWindowWrap: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let cssWindow: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let cssContent: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let cssCloseButton: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let currentTransitionBg: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let currentTransitionWindow: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let prevBodyPosition: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let prevBodyOverflow: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let prevBodyWidth: any;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const camelCaseToDash = (str: any) =>
    str.replace(/([a-zA-Z])(?=[A-Z])/g, '$1-').toLowerCase();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const toCssString = (props: any) =>
    props
      ? Object.keys(props).reduce(
          (str, key) => `${str}; ${camelCaseToDash(key)}: ${props[key]}`,
          ''
        )
      : '';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const isFunction = (f: any) => !!(f && f.constructor && f.call && f.apply);

  const updateStyleTransition = () => {
    cssBg = toCssString(
      Object.assign(
        {},
        {
          width: window.innerWidth,
          height: window.innerHeight,
        },
        state.styleBg
      )
    );
    cssWindowWrap = toCssString(state.styleWindowWrap);
    cssWindow = toCssString(state.styleWindow);
    cssContent = toCssString(state.styleContent);
    cssCloseButton = toCssString(state.styleCloseButton);
    currentTransitionBg = state.transitionBg;
    currentTransitionWindow = state.transitionWindow;
  };

  const toVoid = () => {};
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let onClose: any = toVoid;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let onClosed: any = toVoid;

  const open = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    NewComponent: any,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    newProps: any = {},
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    options: any = {},
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    callback: any = {}
  ) => {
    Component = bind(NewComponent, newProps);
    state = {...defaultState, ...options};
    updateStyleTransition();
    disableScroll();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onClose = (event: any) => {
      if (callback.onClose) callback.onClose(event);
      /**
       * The close event is fired right before the modal closes
       * @event {void} close
       */
      dispatch('close');
      /**
       * The closing event is fired right before the modal closes
       * @event {void} closing
       * @deprecated Listen to the `close` event instead
       */
      dispatch('closing'); // Deprecated. Do not use!
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onClosed = (event: any) => {
      if (callback.onClosed) callback.onClosed(event);
      /**
       * The closed event is fired after the modal's closing transition
       * @event {void} closed
       */
      dispatch('closed');
    };
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const close = (callback: any = {}) => {
    if (!Component) return;
    onClose = callback.onClose || onClose;
    onClosed = callback.onClosed || onClosed;
    Component = null;
    enableScroll();
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleKeydown = (event: any) => {
    if (state.closeOnEsc && Component && event.key === 'Escape') {
      event.preventDefault();
      close();
    }

    if (Component && event.key === 'Tab' && !state.disableFocusTrap) {
      // trap focus
      const nodes = modalWindow.querySelectorAll('*');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const tabbable: any = Array.from(nodes).filter(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (node: any) => node.tabIndex >= 0
      );

      let index = tabbable.indexOf(document.activeElement);
      if (index === -1 && event.shiftKey) index = 0;

      index += tabbable.length + (event.shiftKey ? -1 : 1);
      index %= tabbable.length;

      tabbable[index].focus();
      event.preventDefault();
    }
  };

  const disableScroll = () => {
    scrollY = window.scrollY;
    prevBodyPosition = document.body.style.position;
    prevBodyOverflow = document.body.style.overflow;
    prevBodyWidth = document.body.style.width;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.overflow = 'hidden';
    document.body.style.width = '100%';
  };

  const enableScroll = () => {
    document.body.style.position = prevBodyPosition || '';
    document.body.style.top = '';
    document.body.style.overflow = prevBodyOverflow || '';
    document.body.style.width = prevBodyWidth || '';
    window.scrollTo(0, scrollY);
  };

  setContext(key, {open, close});

  let isMounted = false;

  $: {
    if (isMounted) {
      if (isFunction(show)) {
        open(show);
      } else {
        close();
      }
    }
  }

  svelte.onDestroy(() => {
    if (isMounted) close();
  });

  svelte.onMount(() => {
    isMounted = true;
  });
</script>

<svelte:window on:keydown={handleKeydown} />

{#if Component}
  <div
    class:bg={!unstyled}
    transition:currentTransitionBg={state.transitionBgProps}
    style={cssBg}
  >
    <div class:wrap={!unstyled} style={cssWindowWrap}>
      <div
        class:window={!unstyled}
        role="dialog"
        aria-modal="true"
        aria-label={state.ariaLabelledBy ? null : state.ariaLabel || null}
        aria-labelledby={state.ariaLabelledBy || null}
        bind:this={modalWindow}
        transition:currentTransitionWindow={state.transitionWindowProps}
        style={cssWindow}
      >
        {#if state.closeButton}
          {#if isFunction(state.closeButton)}
            <svelte:component this={state.closeButton} onClose={close} />
          {:else}
            <button
              class:close={!unstyled}
              aria-label="Close modal"
              style={cssCloseButton}
            />
          {/if}
        {/if}
        <div class:content={!unstyled} style={cssContent}>
          <svelte:component this={Component} />
        </div>
      </div>
    </div>
  </div>
{/if}
<slot />

<style>
  * {
    box-sizing: border-box;
  }

  .bg {
    position: fixed;
    z-index: 1000;
    top: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.66);
  }

  .wrap {
    position: relative;
    margin: 2rem;
    max-height: 100%;
  }

  .window {
    position: relative;
    width: 40rem;
    max-width: 100%;
    max-height: 100%;
    margin: 2rem auto;
    color: black;
    border-radius: 0.5rem;
    background: white;
  }

  .content {
    position: relative;
    padding: 1rem;
    max-height: calc(100vh - 4rem);
    overflow: auto;
    margin-top: 5rem;
  }

  .close {
    display: block;
    box-sizing: border-box;
    position: absolute;
    z-index: 1000;
    top: 1rem;
    right: 1rem;
    margin: 0;
    padding: 0;
    width: 1.5rem;
    height: 1.5rem;
    border: 0;
    color: black;
    border-radius: 1.5rem;
    background: white;
    box-shadow: 0 0 0 1px black;
    transition:
      transform 0.2s cubic-bezier(0.25, 0.1, 0.25, 1),
      background 0.2s cubic-bezier(0.25, 0.1, 0.25, 1);
    -webkit-appearance: none;
  }

  .close:before,
  .close:after {
    content: '';
    display: block;
    box-sizing: border-box;
    position: absolute;
    top: 50%;
    width: 1rem;
    height: 1px;
    background: black;
    transform-origin: center;
    transition:
      height 0.2s cubic-bezier(0.25, 0.1, 0.25, 1),
      background 0.2s cubic-bezier(0.25, 0.1, 0.25, 1);
  }

  .close:before {
    -webkit-transform: translate(0, -50%) rotate(45deg);
    -moz-transform: translate(0, -50%) rotate(45deg);
    transform: translate(0, -50%) rotate(45deg);
    left: 0.25rem;
  }

  .close:after {
    -webkit-transform: translate(0, -50%) rotate(-45deg);
    -moz-transform: translate(0, -50%) rotate(-45deg);
    transform: translate(0, -50%) rotate(-45deg);
    left: 0.25rem;
  }

  .close:hover {
    background: black;
  }

  .close:hover:before,
  .close:hover:after {
    height: 2px;
    background: white;
  }

  .close:focus {
    border-color: #3399ff;
    box-shadow: 0 0 0 2px #3399ff;
  }

  .close:active {
    transform: scale(0.9);
  }

  .close:hover,
  .close:focus,
  .close:active {
    outline: none;
  }
</style>
