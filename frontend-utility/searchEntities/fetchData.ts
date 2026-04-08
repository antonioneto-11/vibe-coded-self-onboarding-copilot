import api from 'Utility/api';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import {ApiTarget} from 'Types/api';
import type {
  SearchEntitiesData,
  SearchEntity,
  SearchEntitiesResponse,
  SearchEntities,
} from 'Types/searchEntity/searchEntitiesType';

export const getSearchEntities = async (
  dealId: number,
  investorId: number
): Promise<SearchEntities> => {
  const payload: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const body = await api.getJson<SearchEntitiesResponse>(
    ApiTarget.V1,
    `deals/${dealId}/investors/${investorId}/search_entities`,
    payload
  );

  return mapResponse(body);
};

const mapResponse = (response: SearchEntitiesResponse): SearchEntities => {
  const entities: SearchEntity[] = response.entities.map(
    (entity: SearchEntitiesData) => {
      const attachments = camelizeKeys(entity.attachments);
      return {
        id: entity.id,
        name: entity.name,
        type: entity.type,
        typeNum: entity.type_num,
        nameRequired: entity.required_fields.name,
        addressRequired: entity.required_fields.address,
        dobRequired: entity.required_fields.date_of_birth,
        tinRequired: entity.required_fields.tin,
        requiredFieldsCount: entity.required_fields.count,
        status: entity.status,
        rerunPerformed: entity.re_run_performed,
        emailContent: entity.email_content,
        enforcementsRequired: entity.required_fields.enforcements,
        attachments,
        lastReviewTime: entity.last_review_time,
      };
    }
  );

  return {
    entities: entities,
    status: response.status,
  };
};
