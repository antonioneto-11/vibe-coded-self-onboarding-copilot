export enum SelectorContainerType {
  LEFT,
  RIGHT,
}

export type SelectorContainerItem = {
  id: number;
  category: string;
  name: string;
  selected?: boolean;
};

type SelectorContainerProps = {
  emptyText: string;
  isLoading?: boolean;
  items: SelectorContainerItem[];
  label: string;
  placeholder?: string;
  onFilter?: (query: string) => void;
  onUpdate: (items: SelectorContainerItem[]) => void;
};

export type SelectorProps = {
  left: SelectorContainerProps;
  right: SelectorContainerProps;
};
