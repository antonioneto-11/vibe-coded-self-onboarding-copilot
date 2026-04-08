import {unionWith, differenceWith, isEqual} from 'lodash';
import type {Writable} from 'svelte/store';

export function addItem<T>(item: T, store: Writable<T[]>) {
  store.update(currentItems => {
    const exists = currentItems.some(existing => isEqual(existing, item));
    if (!exists) {
      return [...currentItems, item];
    }
    return currentItems;
  });
}

export function removeItem<T>(item: T, store: Writable<T[]>) {
  store.update(currentItems => {
    return currentItems.filter(existing => !isEqual(existing, item));
  });
}

export function addItemsPage<T>(listId: T[], store: Writable<T[]>) {
  store.update(currentItems => {
    return unionWith(currentItems, listId, isEqual);
  });
}

export function removeItemsPage<T>(listId: T[], store: Writable<T[]>) {
  store.update(currentItems => {
    return differenceWith(currentItems, listId, isEqual);
  });
}
