import {get} from 'svelte/store';
import {alertStore} from 'Store/LocalAlertStore';
import {currentCampaign} from 'Store/ttw/campaignStore';
import {ApiTarget} from 'Types/api';
import type {Page, PageResponse} from 'Types/pages/pagesTypes';
import type {PageTemplate} from 'Types/pages/templates/templatesTypes';
import api from 'Utility/api';
import {snakeCaseKeys, camelizeKeys} from 'Utility/commons/transformKeys';

export enum PageType {
  SHW = 'shw',
}

export const createPageFromTemplate = async (
  entityType: string,
  entityId: string | number,
  templateId: string
): Promise<Page> => {
  try {
    const params = {
      entityType,
      entityId,
      templateId,
    };

    const url = 'pages/actions/create_by_template';
    const response = camelizeKeys(
      await api.postJson<PageResponse>(ApiTarget.V1, url, snakeCaseKeys(params))
    );

    if (entityType === 'TtwCampaign') {
      currentCampaign.set({
        ...get(currentCampaign),
        pageAssigned: true,
        pageId: response.id,
      });
    }

    return response;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return {};
  }
};

export const upsertPageFromTemplate = async (
  entityType: string,
  entityId: string | number,
  templateId: string
): Promise<Page> => {
  try {
    const params = {
      entityType,
      entityId,
      templateId,
    };

    const url = 'pages/actions/upsert_by_template';
    const response = camelizeKeys(
      await api.patchJson<PageResponse>(
        ApiTarget.V1,
        url,
        snakeCaseKeys(params)
      )
    );

    return response;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return {};
  }
};

export const getPage = async (
  entityType: string,
  entityId: number,
  pageId: string | number,
  renderMode: string
): Promise<Page> => {
  try {
    const url = `pages/${pageId}/${entityType}/${entityId}?render_mode=${renderMode}`;
    const response = camelizeKeys(await api.getJson(ApiTarget.V1, url)) as Page;

    return response;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return {};
  }
};

export const createBlankPage = async (
  entityType: string,
  entityId: string | number
): Promise<Page> => {
  try {
    const params = {
      entityType,
      entityId,
    };

    const url = 'pages/actions/create_blank_page';
    const response = camelizeKeys(
      await api.postJson<PageResponse>(ApiTarget.V1, url, snakeCaseKeys(params))
    );

    return response;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return {};
  }
};

export const createTemplate = async (
  templateName: string,
  pageId: string
): Promise<PageTemplate> => {
  try {
    const params = {
      name: templateName,
      templateType: 'ttw',
      systemTemplate: false,
    };

    const url = `pages/${pageId}/template`;
    const response = await api.postJson(
      ApiTarget.V1,
      url,
      snakeCaseKeys(params)
    );

    return response;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong creating the template: ${error?.message}`,
    });
    return {};
  }
};

export const updateTemplate = async (
  templateName: string,
  htmlContent: string,
  jsonContent: string,
  pageId: string
): Promise<void> => {
  try {
    const params = {
      name: templateName,
      jsonContent,
      htmlContent,
    };

    const url = `pages/${pageId}/template`;
    await api.patchJson(ApiTarget.V1, url, snakeCaseKeys(params));
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong updating the template: ${error?.message}`,
    });
  }
};

export const publishPage = async (
  entityType: string,
  entityId: number
): Promise<Page> => {
  try {
    const url = `${entityType}/${entityId}/page/publish`;
    return camelizeKeys(await api.patchJson(ApiTarget.V1, url)) as Page;
  } catch (error) {
    if (error.message && error.message.match('embeddable')) {
      return {validationErrors: error.message} as Page;
    }

    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong publishing the page: ${error?.message}`,
    });
    return null;
  }
};

export const requestToPublishPage = async (
  entityType: PageType,
  entityId: number
): Promise<Page> => {
  try {
    const url = `${entityType}/${entityId}/page/request_publish`;
    return camelizeKeys(await api.patchJson(ApiTarget.V1, url)) as Page;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong requesting to publish the page: ${error?.message}`,
    });
    return null;
  }
};

export const updatePage = async (
  entityType: string,
  entityId: number,
  draftJsonContent: string,
  customizedFromEditor = true
): Promise<Page> => {
  try {
    const params = {
      draftJsonContent,
      customizedFromEditor: customizedFromEditor,
    };
    const url = `${entityType}/${entityId}/page`;
    return camelizeKeys(
      await api.patchJson(ApiTarget.V1, url, snakeCaseKeys(params))
    ) as Page;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong saving the page: ${error?.message}`,
    });
    return null;
  }
};
