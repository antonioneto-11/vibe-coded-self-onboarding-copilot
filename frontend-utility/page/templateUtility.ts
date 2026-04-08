import {alerts} from 'Store/globalStore';
import {ApiTarget} from 'Types/api';
import type {Page} from 'Types/pages/pagesTypes';
import type {PageTemplate} from 'Types/pages/templates/templatesTypes';
import api from 'Utility/api';
import {snakeCaseKeys, camelizeKeys} from 'Utility/commons/transformKeys';

export const getPageTemplate = async (
  pageTemplateId: number
): Promise<Page> => {
  try {
    const url = `pages/templates/${pageTemplateId}`;
    const response = camelizeKeys(
      await api.getJson(ApiTarget.V1, url)
    ) as PageTemplate;

    return response;
  } catch (error) {
    alerts.add(
      'danger',
      `An error occurred while fetching the page template: ${error?.message}`,
      true,
      true
    );
    return {};
  }
};

export const updatePageTemplate = async (
  pageTemplateId: number,
  jsonContent: string,
  htmlContent: string
): Promise<void> => {
  try {
    const params = {
      jsonContent,
      htmlContent,
    };

    const url = `pages/templates/${pageTemplateId}`;
    await api.patchJson(ApiTarget.V1, url, snakeCaseKeys(params));
    alerts.add(
      'success',
      'The page template has been updated successfully',
      true,
      true
    );
  } catch (error) {
    alerts.add(
      'danger',
      `An error occurred while updating the page template: ${error?.message}`,
      true,
      true
    );
  }
};
