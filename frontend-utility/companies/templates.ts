import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {
  TemplateContent,
  TemplateListResponse,
} from 'Types/Editor/template';
import {alertStore} from 'Store/LocalAlertStore';
import {camelizeKeys, snakeCaseKeys} from 'Utility/commons/transformKeys';

export const getTemplates = async (
  kind: string,
  company_id: number
): Promise<TemplateListResponse> => {
  const url = `companies/${company_id}/templates/?type=${kind}`;
  const response = await api.getJson<TemplateListResponse>(ApiTarget.V1, url);

  return response;
};

export const getPageTemplateContent = async (
  companyId: number,
  templateId: string
): Promise<TemplateContent> => {
  try {
    const url = `companies/${companyId}/templates/${templateId}/content`;
    const response = (await api.getJson(ApiTarget.V1, url)) as TemplateContent;

    return camelizeKeys(response);
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return {};
  }
};

export const createTtwEmailTemplate = async (
  entityId: number,
  templateName: string,
  htmlContent: string,
  jsonContent: string,
  entityType = 'ttw_campaign'
): Promise<void> => {
  try {
    const params = {
      id: entityId,
      entity_type: entityType,
      name: templateName,
      htmlContent,
      jsonContent,
      systemTemplate: false,
    };

    const url = 'ttw/campaigns/emails/templates';
    await api.postJson(ApiTarget.V1, url, snakeCaseKeys(params));

    alertStore.setAlert({
      type: 'success',
      message: 'Template created successfully',
    });
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong creating the template: ${error?.message}`,
    });
  }
};
