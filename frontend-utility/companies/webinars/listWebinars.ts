import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {get} from 'svelte/store';
import {currentCompany} from 'Store/companiesStore';
import {type WebinarResponse, webinarSessionList} from 'Store/webinarStore';
import {camelizeKeys, snakeCaseKeys} from 'Utility/commons/transformKeys';

export const listWebinars = async (): Promise<void> => {
  try {
    const response = camelizeKeys(
      await api.getJson(
        ApiTarget.V1,
        `companies/${get(currentCompany).id}/webinars/sessions`
      )
    ) as WebinarResponse;

    webinarSessionList.set(response);
  } catch (error) {
    return error;
  }
};

export const sendWebinarInvitation = async (payload): Promise<boolean> => {
  try {
    const response = (await api.postJson(
      ApiTarget.V1,
      `companies/${get(currentCompany).id}/webinars/send_invitation`,
      {
        body: JSON.stringify(snakeCaseKeys(payload)),
      }
    )) as {success: boolean};

    return response.success;
  } catch (error) {
    return error;
  }
};
