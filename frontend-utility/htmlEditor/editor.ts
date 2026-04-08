import {ApiTarget} from 'Types/api';
import api from 'Utility/api';

export type BeefreeAuthResponse = {
  access_token: string;
  v2: boolean;
};

export type BeefreeErrorResponse = {
  code: number;
  message: string;
  status_code: number;
};

export enum EditorTypes {
  EMAIL = 'email',
  PAGE = 'page',
}

export const getAccessToken = async (
  userId: number,
  uid: string,
  type: EditorTypes
): Promise<BeefreeAuthResponse> => {
  const response = await api.post(ApiTarget.V1, 'editor/get_access_token', {
    body: JSON.stringify({user_id: userId, uid, type}),
    headers: {'Content-Type': 'application/json'},
  });

  const responseData = await response.json();

  if (response?.ok) {
    return responseData as BeefreeAuthResponse;
  } else {
    throw new Error((responseData as BeefreeErrorResponse).message);
  }
};
