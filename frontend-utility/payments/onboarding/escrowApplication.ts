import internalApi from 'Utility/internalApi';
import {getDealIdFromUrl as dealId} from 'Utility/url';
import {alerts} from 'Store/globalStore';
import type {EscrowApplicationDocument} from 'Types/payments/escrowApplicationDocument';
import {uploadedFileList} from 'Store/payments/onboarding/escrowApplicationStore';
import type {OnboardingStage} from 'Store/servePaymentsStore';

export const uploadFile = async (
  file: File
): Promise<EscrowApplicationDocument> => {
  const data = new FormData();
  data.append('file', file);

  try {
    const response = await internalApi.post(
      `deals/${dealId()}/payment_onboarding/escrow_application_documents`,
      {body: data}
    );

    const responseData = await response.json();

    if (!response.ok) {
      return Promise.reject(
        new Error(
          responseData.error || 'Unable to upload file. Please try again later'
        )
      );
    }

    return responseData;
  } catch {
    return Promise.reject(
      new Error('Unable to upload file. Please try again later')
    );
  }
};

export const loadDocuments = async (): Promise<void> => {
  try {
    const url = `deals/${dealId()}/payment_onboarding/escrow_application_documents`;
    const payload = {
      headers: {'Content-Type': 'application/json'},
    };

    const response = await internalApi.get(url, payload);

    const documents: EscrowApplicationDocument[] = await response.json();
    uploadedFileList.set(documents);
  } catch (_error) {
    alerts.add('danger', 'Something went wrong during loading documents.');
  }
};

export const deleteFile = async (fileId: number): Promise<boolean> => {
  const response = await internalApi.delete(
    `deals/${dealId()}/payment_onboarding/escrow_application_documents/${fileId}`
  );

  if (response && response.ok) {
    return true;
  } else {
    return Promise.reject(
      new Error('Unable to delete file. Please try again later')
    );
  }
};

export const submitEscrowAccountApplication =
  async (): Promise<OnboardingStage | null> => {
    try {
      const url = `deals/${dealId()}/escrow/account_application/submit`;
      const payload = {
        headers: {'Content-Type': 'application/json'},
      };

      const response = await internalApi.post(url, payload);

      const responseData = await response.json();

      return responseData.onboardingStage;
    } catch (_error) {
      alerts.add('danger', 'Something went wrong. Please try again');
      return null;
    }
  };
