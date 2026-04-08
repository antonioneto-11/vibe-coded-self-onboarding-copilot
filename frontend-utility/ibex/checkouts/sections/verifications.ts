import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {alerts} from 'Store/globalStore';

type Id = number | string;

export const uploadFile = async (dealId: Id, investorId: Id, file: File) => {
  const url = `/deals/${dealId}/investors/${investorId}/add_506c_document`;
  const body = new FormData();

  body.append('file', file);

  try {
    const response = await api.post(ApiTarget.V1, url, {body});

    if (response?.ok) {
      alerts.add('success', 'File uploaded successfully', true, true);
    } else {
      throw new Error('Error uploading file');
    }
  } catch (_error) {
    throw new Error('Error uploading file');
  }
};
