import {ApiTarget} from 'Types/api';
import api from 'Utility/api';

export const convertHeicToJpeg = async (file: File): Promise<File> => {
  const url = '/uploads/convert_heic_to_jpeg';
  const body = new FormData();

  body.append('file', file);
  const response = await api.post(ApiTarget.V1, url, {body});

  if (!response.ok) {
    const error = await response.json();
    throw error;
  }

  const data = await response.blob();
  const fileName = file.name.replace(/\.(heic|heif)$/i, '.jpeg');

  return new File([data], fileName, {type: 'image/jpeg'});
};
