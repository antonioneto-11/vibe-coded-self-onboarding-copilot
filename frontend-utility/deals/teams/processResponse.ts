import type {SavedMember} from 'Types/teams';
import {ErrorCode} from './errorCode';

export const processResponse = async (
  response: Response | undefined
): Promise<SavedMember | boolean> => {
  if (!response) {
    throw new Error('Response is undefined');
  }

  if (response.ok) {
    const json = (await response.json()) as Record<string, SavedMember>;
    return json.data;
  } else {
    if (response.status === 422) {
      throw new Error(ErrorCode.SIGNATORY_IS_INVESTOR);
    }

    return false;
  }
};
