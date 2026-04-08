import {isEmbedded} from 'Store/embedded/embeddedFlowStore';
import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {fetchWithAuth, originURL} from 'Utility/fetchAuth';
import type {Deal} from 'Utility/investorFlow/entity';
import {get} from 'svelte/store';

export type AgreementSignature = {
  dropboxSignClientId?: string;
  embeddedUrl?: string;
};

export const generateAgreementDocument = async (
  deal: Deal,
  investor_id: number
): Promise<AgreementSignature> => {
  try {
    if (get(isEmbedded)) {
      const url = `deals/${deal.id}/investors/${investor_id}/signature/create`;

      const response = await api.postJson(ApiTarget.V1, url);

      return response['signature'];
    } else {
      const url = `${originURL}/deals/${deal.document_package_id}/investors/${investor_id}/signature`;

      const response = await fetchWithAuth(url, {
        method: 'POST',
        headers: {'content-type': 'application/json'},
      });

      const {signature} = await response.json();
      return signature;
    }
  } catch (error) {
    return error;
  }
};

export const signAgreementDocument = async (
  signatureId: string,
  deal: Deal,
  investor_id: number
): Promise<{redirectUrl?: string}> => {
  try {
    if (get(isEmbedded)) {
      const url = `deals/${deal.id}/investors/${investor_id}/signature/signed`;
      const body = {signature_id: signatureId};

      const response = await api.postJson(ApiTarget.V1, url, body);

      return response;
    } else {
      const url = `${originURL}/deals/${deal.document_package_id}/investors/${investor_id}/signature/signed?signature_id=${signatureId}`;
      const response = await fetchWithAuth(url, {
        method: 'GET',
        headers: {Accept: 'application/json'},
      });

      return await response.json();
    }
  } catch (error) {
    return error;
  }
};
