import {ApiTarget} from 'Types/api';
import api from 'Utility/api';

type PresignUrlResponse = {
  presigned_url: string;
  file_key: string;
};

export const fetchPresignedUrl = async (
  filename: string,
  target = 'GENERAL_UPLOAD'
): Promise<PresignUrlResponse> => {
  try {
    const params = {filename, target};

    return await api.postJson<PresignUrlResponse>(
      ApiTarget.V1,
      '/uploads/generate_url',
      params
    );
  } catch (error) {
    const errorMessage = `Failed to generate presigned url for [${filename}] at [${target}]`;
    console.error(`${errorMessage}: ${error}`);
    throw error;
  }
};

export const storeFile = async (
  input: File,
  url: string,
  contentType: string
): Promise<void> => {
  try {
    const headers = {'Content-Type': contentType};
    const response = await fetch(url, {
      method: 'PUT',
      body: input,
      headers: headers,
    });

    if (!response?.ok) {
      /**
       * Both Google Cloud Storage and AWS S3 return error details in an XML response.
       * We read the response stream into a string to make the error readable,
       * as it is in XML format. This avoids JSON parse errors.
       */
      const body = await response.text();
      throw new Error(body);
    }
  } catch (error) {
    const errorMessage = `Failed to store file [${input.name}] at [${url}]`;
    console.error(`${errorMessage}: ${error}`);
    throw error;
  }
};
