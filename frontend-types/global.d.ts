/* eslint-disable @typescript-eslint/consistent-type-imports */

declare type Item = import('svelte-dnd-action').Item;
declare type DndEvent<ItemType = Item> =
  import('svelte-dnd-action').DndEvent<ItemType>;

/* eslint-enable @typescript-eslint/consistent-type-imports */

declare namespace svelteHTML {
  interface HTMLAttributes<T> {
    'on:consider'?: (
      // @ts-expect-error INFO: https://github.com/isaacHagoel/svelte-dnd-action#typescript
      event: CustomEvent<DndEvent<ItemType>> & {target: EventTarget & T}
    ) => void;
    'on:finalize'?: (
      // @ts-expect-error INFO: https://github.com/isaacHagoel/svelte-dnd-action#typescript
      event: CustomEvent<DndEvent<ItemType>> & {target: EventTarget & T}
    ) => void;
    'on:tokenGenerated'?: (event?: CustomEvent) => void;
  }
}

declare namespace JSX {
  interface IntrinsicElements {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sveltewindow: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sveltecomponent: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    slot: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    div: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    button: any;
  }
}
