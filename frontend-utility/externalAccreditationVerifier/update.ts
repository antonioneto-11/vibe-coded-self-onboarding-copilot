import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {SnakeToCamelCaseKeys} from 'Utility/commons/transformKeys';
import {camelizeKeys, snakeCaseKeys} from 'Utility/commons/transformKeys';
import type {ExternalAccreditationVerifier} from 'Types/externalAccreditationVerifier/externalVerifier';

const requestParams = (
  payload: Partial<ExternalAccreditationVerifier>,
  investorId: number
) => {
  return JSON.stringify(
    snakeCaseKeys({
      name: `${payload.firstName} ${payload.lastName}`,
      country: payload.country,
      region: payload.region,
      credentialNumber: payload.credentialNumber,
      credentialType: payload.credentialType,
      accredited: payload.accredited,
      investorId: investorId,
    })
  );
};

export const updateVerifier = async (
  token: string,
  investorId: number,
  payload: Partial<ExternalAccreditationVerifier>
): Promise<ExternalAccreditationVerifier> => {
  const response = await api.putJson<
    SnakeToCamelCaseKeys<ExternalAccreditationVerifier>
  >(
    ApiTarget.V1,
    `external_accreditation_verifier/${token}`,
    {
      body: requestParams(payload, investorId),
      headers: {'Content-Type': 'application/json'},
    },
    {anonymous: true}
  );

  return camelizeKeys(response);
};
