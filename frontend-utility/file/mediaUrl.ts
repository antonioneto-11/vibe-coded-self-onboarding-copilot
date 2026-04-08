import {ApiTarget} from 'Types/api';
import api from 'Utility/api';

export type PresignedUrlResponse = {
  presigned_url: string | null;
  file_key: string | null;
};

/**
 * Determines if a file key or URL represents an image file.
 * @param key - The file key or URL to check
 * @returns true if the key ends with .jpg, .jpeg, or .png extension (case-insensitive)
 */
export const isImage = (key: string): boolean => {
  if (!key) {
    return false;
  }

  const lowerKey = key.toLowerCase();

  return (
    lowerKey.endsWith('.jpg') ||
    lowerKey.endsWith('.jpeg') ||
    lowerKey.endsWith('.png')
  );
};

/**
 * Fetches a presigned URL for viewing/downloading a file from the server.
 * @param url - The URL path to fetch the presigned URL from (must start with '/')
 * @returns A promise that resolves to an object containing presigned_url and file_key
 */
export const fetchPresignedUrlForView = async (
  url: string
): Promise<PresignedUrlResponse> => {
  const response = await api.get(ApiTarget.V1, url);

  return response.json();
};

/**
 * Processes a media URL to determine the hotlink URL and whether it's embeddable.
 * If the URL starts with '/', it fetches a presigned URL from the server.
 * Otherwise, it uses the URL directly.
 * @param mediaUrl - The media URL to process
 * @returns A promise that resolves to an object containing hotlinkUrl and isCreativeEmbeddable
 */
export const processMediaUrl = async (
  mediaUrl: string
): Promise<{hotlinkUrl: string; isCreativeEmbeddable: boolean}> => {
  if (mediaUrl.startsWith('/')) {
    const presignedUrlResult = await fetchPresignedUrlForView(mediaUrl);

    return {
      hotlinkUrl: presignedUrlResult.presigned_url,
      isCreativeEmbeddable: isImage(presignedUrlResult.file_key),
    };
  } else {
    return {
      hotlinkUrl: mediaUrl,
      isCreativeEmbeddable: true, // Assume external urls are images - there's no way to determine if they're embeddable
    };
  }
};
