import type {SearchEntityType} from 'Utility/commons/searchEntityUtility';
import {placeholdersBySearchEntityType} from 'Utility/commons/searchEntityUtility';

export function placeholdersByEntityType(entityType: SearchEntityType) {
  if (entityType.isCorporation) {
    return placeholdersBySearchEntityType.NON_TRUST;
  } else {
    return placeholdersBySearchEntityType.INDIVIDUAL;
  }
}
