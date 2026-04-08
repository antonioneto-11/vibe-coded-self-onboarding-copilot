import {fetchWithAuth} from 'Utility/fetchAuth';
import type {
  Attachment,
  AttachmentResponse,
} from 'Types/investor/investorTypes';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import {searchEntitiesStore} from 'Store/rerunAlloySearchStore';
import {SearchEntityStatus} from 'Store/deals/investors/BackgroundChecksStore';

const getFileNameFromFormData = (formData: FormData): string => {
  for (const value of formData.values()) {
    if (value instanceof File) {
      return value.name;
    }
  }

  return '';
};

export const uploadDocument = async (url: string, body: FormData) => {
  const fileName = getFileNameFromFormData(body);

  try {
    const response = await fetchWithAuth(url, {
      method: 'POST',
      body: body,
      headers: {
        Accept: 'application/json',
      },
    });

    if (response?.ok) {
      return await response.json();
    } else {
      const body = await response.json();
      const error = body?.error;
      throw new Error(error?.message || error || 'Server Error');
    }
  } catch (error) {
    const errorMessage = `Failed to upload a file "${fileName}" to ${url}`;
    console.error(`${errorMessage}: ${error}`);
    throw error;
  }
};

export const updateSearchEntitiesStore = async (
  responseAttachments: AttachmentResponse[],
  searchEntityId: string | number
) => {
  responseAttachments.forEach(responseAttachment => {
    const newAttachment: Attachment = camelizeKeys(responseAttachment);

    searchEntitiesStore.update(store => {
      return {
        ...store,
        entities: store?.entities?.map(entity => {
          if (entity.id === searchEntityId) {
            entity.status = SearchEntityStatus.DOCUMENT_REVIEW_PENDING;
            entity.attachments = [...entity.attachments, newAttachment];
          }

          return entity;
        }),
      };
    });
  });
};
