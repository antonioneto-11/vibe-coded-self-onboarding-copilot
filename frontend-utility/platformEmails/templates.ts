import {alertStore} from 'Store/LocalAlertStore';
import type {TemplateListResponse} from 'Types/Editor/template';
import {getTemplates} from 'Utility/companies/templates';

export const getTemplateList = async (
  companyId: number
): Promise<TemplateListResponse> => {
  try {
    const response = await getTemplates('email', companyId);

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
