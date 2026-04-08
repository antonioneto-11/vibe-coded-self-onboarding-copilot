import type {Writable} from 'svelte/store';

export type CustomElementEvent<T extends HTMLElement> = Event & {
  target: T;
  currentTarget: T;
};

export type CustomSubmitEvent<T extends HTMLElement> = SubmitEvent & {
  target: T;
  currentTarget: T;
};

export type CustomDragEvent<T extends HTMLElement> = DragEvent & {
  target: T;
  currentTarget: T;
};

export type GetContextForm<> = {
  errors?: Writable<unknown>;
  onChange?: (name: string, value: unknown) => void;
  onSubmit?: (event: CustomSubmitEvent<HTMLFormElement>) => void;
  values?: Record<string, unknown>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onInput?: any;
  onBlur?: (e: FocusEvent) => void;
};

export type GetContextModal<> = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  open: any;
  close: () => void;
  openModal: () => void;
  closeModal: () => void;
};

export type RawInputEvent = {
  title: string;
  message: string;
};
