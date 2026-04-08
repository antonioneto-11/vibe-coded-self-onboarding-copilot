export type Item = {
  id: number;
  name: string;
  is_included?: boolean;
  is_terms_and_conditions?: boolean;
  url?: string;
};

export type DnDEvent = {
  detail: {
    items: Item[];
    container: 'available' | 'included';
    reorder: boolean;
  };
};

export type RemoveEvent = {
  detail: {
    item: Item;
  };
};

export type UpdateEvent = {
  detail: {
    item: Item;
    is_included: boolean;
  };
};

export const FLIP_DURATION_MS = 250;
