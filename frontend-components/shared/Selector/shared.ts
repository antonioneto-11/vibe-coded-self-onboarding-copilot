import type {SelectorContainerItem} from 'Types/shared/Selector';

export const checkCategorySelection = (
  category: string,
  items: SelectorContainerItem[]
) => {
  return items
    .filter(item => item.category === category)
    .every(item => item.selected);
};
