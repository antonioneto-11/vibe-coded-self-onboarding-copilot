import type {TemplateListResponse} from 'Types/Editor/template';

import {getTemplates} from 'Utility/companies/templates';

import {alertStore} from 'Store/LocalAlertStore';

export const getTemplateList = async (
  companyId: number
): Promise<TemplateListResponse> => {
  try {
    const response = await getTemplates('shw', companyId);

    return response;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return {
      public: [],
      private: [],
    };
  }
};
