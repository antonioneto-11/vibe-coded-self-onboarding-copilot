import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {SnakeToCamelCaseKeys} from 'Utility/commons/transformKeys';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import type {ExternalAccreditationVerifier} from 'Types/externalAccreditationVerifier/externalVerifier';

export const getByToken = async (
  token: string
): Promise<ExternalAccreditationVerifier> => {
  const response = await api.getJson<
    SnakeToCamelCaseKeys<ExternalAccreditationVerifier>
  >(ApiTarget.V1, `external_accreditation_verifier/${token}`, null, {
    anonymous: true,
  });

  return camelizeKeys(response);
};
