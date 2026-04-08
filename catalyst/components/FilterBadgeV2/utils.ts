import type {
  FilterBadgeV2Props,
  TextFilterBadgeV2Props,
  NumberFilterBadgeV2Props,
  DateFilterBadgeV2Props,
  TextFilterConfig,
} from './index';

export type FilterItem = {
  key?: string;
  value: string;
  checked: boolean;
};

export const normalizeFilterOption = (
  item: string | {key: string; label: string}
): Omit<FilterItem, 'checked'> => {
  if (typeof item === 'string') {
    return {value: item};
  }
  return {key: item.key, value: item.label};
};

export const getItemIdentifier = (item: FilterItem): string => {
  return item.key ?? item.value;
};

export const filterItemsBySearchTerm = (
  items: FilterItem[],
  searchTerm: string,
  options: TextFilterConfig['options']
): FilterItem[] => {
  if (!searchTerm) return items;

  const filtersHasKey = options.some(
    item => typeof item !== 'string' && item.key
  );
  return items.filter(item => {
    const optionValue = filtersHasKey
      ? {key: item.key, label: item.value}
      : item.value;

    return normalizeFilterOption(optionValue)
      .value.toLowerCase()
      .includes(searchTerm.toLowerCase());
  });
};

/**
 * Compute the new value for a text filter when an item is toggled.
 * Returns the new set of checked identifiers and the value to emit.
 */
export const computeTextFilterChange = (
  changedItem: FilterItem,
  currentIdentifiers: Set<string>,
  multiple: boolean
): {newIdentifiers: Set<string>; valueToEmit: string[] | null} => {
  const changedItemIdentifier = getItemIdentifier(changedItem);
  const valueToDispatch = changedItem.key ?? changedItem.value;

  if (multiple) {
    const checked = !changedItem.checked;
    let newIdentifiers: Set<string>;

    if (checked) {
      newIdentifiers = new Set([...currentIdentifiers, changedItemIdentifier]);
    } else {
      newIdentifiers = new Set(
        [...currentIdentifiers].filter(id => id !== changedItemIdentifier)
      );
    }

    const newValue: string[] = Array.from(newIdentifiers);
    return {
      newIdentifiers,
      valueToEmit: newValue.length > 0 ? newValue : null,
    };
  } else {
    return {
      newIdentifiers: new Set([changedItemIdentifier]),
      valueToEmit: [valueToDispatch],
    };
  }
};

/**
 * Format the label for a text filter badge.
 * Returns the base label if no filter is applied, or a formatted label
 * showing the selected option labels.
 */
export const formatTextFilterLabel = (
  label: string,
  value: string[] | null,
  options: TextFilterConfig['options']
): string => {
  if (!value || value.length === 0) {
    return label;
  }

  const getOptionLabel = (identifier: string): string => {
    const option = options.find(opt => {
      if (typeof opt === 'string') {
        return opt === identifier;
      }
      return opt.key === identifier || opt.label === identifier;
    });

    if (!option) return identifier;
    return typeof option === 'string' ? option : option.label;
  };

  const labels = value.map(getOptionLabel);
  const joinedLabels = labels.join(', ');

  if (joinedLabels.length <= 40) {
    return `${label}: ${joinedLabels}`;
  }

  const itemCount = value.length;
  const itemText = itemCount === 1 ? 'item' : 'items';
  return `${label}: ${itemCount} ${itemText} selected`;
};

const isNumberFilter = (
  props: FilterBadgeV2Props
): props is NumberFilterBadgeV2Props => {
  return props.type === 'number';
};

const isTextFilter = (
  props: FilterBadgeV2Props
): props is TextFilterBadgeV2Props => {
  return props.type === 'text';
};

const isDateFilter = (
  props: FilterBadgeV2Props
): props is DateFilterBadgeV2Props => {
  return props.type === 'date';
};

/**
 * Format a date string for display (YYYY-MM-DD to human readable)
 */
const formatDateValue = (dateStr: string | null): string => {
  if (!dateStr) return '';
  try {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
};

/**
 * Format the label for a date filter badge.
 * Returns the base label if no filter is applied, or a formatted label
 * showing the selected date range.
 */
export const formatDateFilterLabel = (
  label: string,
  value: {start: string | null; end: string | null} | null
): string => {
  if (!value || (value.start === null && value.end === null)) {
    return label;
  }

  const start = value.start;
  const end = value.end;

  if (start && end) {
    return `${label}: ${formatDateValue(start)} - ${formatDateValue(end)}`;
  } else if (start) {
    return `${label}: From ${formatDateValue(start)}`;
  } else if (end) {
    return `${label}: Until ${formatDateValue(end)}`;
  }

  return label;
};

/**
 * Format the label for a number filter badge.
 * Returns the base label if no filter is applied, or a formatted label
 * showing the selected range (min/max, min only, or max only).
 */
export const formatNumberFilterLabel = (
  label: string,
  value: {min: number | null; max: number | null} | null,
  prefix?: string,
  suffix?: string
): string => {
  if (!value || (value.min === null && value.max === null)) {
    return label;
  }

  const prefixStr = prefix || '';
  const suffixStr = suffix || '';
  const formatValue = (val: number | null): string => {
    if (val === null) return '';
    return val.toLocaleString();
  };

  const min = value.min;
  const max = value.max;

  if (min !== null && max !== null) {
    return `${label}: ${prefixStr}${formatValue(
      min
    )} - ${prefixStr}${formatValue(max)}${suffixStr ? ' ' + suffixStr : ''}`;
  } else if (min !== null) {
    return `${label}: ${prefixStr}${formatValue(min)}+${
      suffixStr ? ' ' + suffixStr : ''
    }`;
  } else if (max !== null) {
    return `${label}: Up to ${prefixStr}${formatValue(max)}${
      suffixStr ? ' ' + suffixStr : ''
    }`;
  }

  return label;
};

/**
 * Format the label for a filter badge based on its type and value.
 * Returns the base label if no filter is applied, or a formatted label
 * showing the selected values.
 */
export const formatLabel = (props: FilterBadgeV2Props): string => {
  if (props.pending) {
    return props.label;
  }

  if (isNumberFilter(props)) {
    return formatNumberFilterLabel(
      props.label,
      props.value,
      props.config.prefix,
      props.config.suffix
    );
  }

  if (isTextFilter(props)) {
    return formatTextFilterLabel(
      props.label,
      props.value,
      props.config.options
    );
  }

  if (isDateFilter(props)) {
    return formatDateFilterLabel(props.label, props.value);
  }

  // Fallback for future filter types - use type assertion since TypeScript
  // sees this as 'never' after exhaustive checks above
  return (props as FilterBadgeV2Props).label;
};
