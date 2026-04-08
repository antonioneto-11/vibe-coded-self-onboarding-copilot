import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {type ViewHistoryItem} from 'Types/viewHistoryItem';
import {snakeCaseKeys} from './commons/transformKeys';
import {alertStore} from 'Store/LocalAlertStore';

export const fetchViewHistoryItems = async (
  currentUserId: number
): Promise<ViewHistoryItem[]> => {
  try {
    const response = await api.get(
      ApiTarget.V1,
      `users/${currentUserId}/view_history`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch view history items');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return [];
  }
};

export const postViewHistoryItems = async (
  currentUserId: number,
  viewableType: string,
  viewableId: number
): Promise<boolean> => {
  try {
    const payload = {
      method: 'POST',
      body: JSON.stringify(
        snakeCaseKeys({
          viewable_type: viewableType,
          viewable_id: viewableId,
        })
      ),
      headers: {'Content-Type': 'application/json'},
    };

    const response = await api.post(
      ApiTarget.V1,
      `users/${currentUserId}/view_history`,
      payload
    );

    if (response.ok) {
      return true;
    }

    return false;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return false;
  }
};
