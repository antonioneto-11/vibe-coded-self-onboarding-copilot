import {getTestTypeLabel} from 'Utility/campaignPerformanceTracker';
import type {MoveToGroupItem} from './types';

export const filterGroups = (
  groups: MoveToGroupItem[],
  validTestCategories: string[],
  searchText: string
): MoveToGroupItem[] => {
  const filteredGroups = groups.filter(group =>
    validTestCategories.includes(group.test_category)
  );

  if (!searchText.trim()) {
    return filteredGroups;
  }

  return filterGroupsBySearchText(filteredGroups, searchText);
};

/**
 * Filters groups by search text matching against group name and test type label
 * @param groups - Array of groups to filter
 * @param searchText - Search text to filter by (case-insensitive)
 * @returns Filtered array of groups
 */
export const filterGroupsBySearchText = (
  groups: MoveToGroupItem[],
  searchText: string
): MoveToGroupItem[] => {
  if (!searchText.trim()) {
    return groups;
  }

  const normalizedSearch = searchText.toLowerCase().trim();

  return groups.filter(group => {
    const nameMatch = group.name.toLowerCase().includes(normalizedSearch);
    const testTypeLabel = getTestTypeLabel(group.test_type);
    const testTypeMatch = testTypeLabel
      .toLowerCase()
      .includes(normalizedSearch);

    return nameMatch || testTypeMatch;
  });
};
