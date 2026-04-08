import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {alertStore} from 'Store/LocalAlertStore';

export const createTemplate = async (
  dealId: number,
  name: string,
  jsonContent: string,
  htmlContent: string,
  templateType: string
): Promise<boolean> => {
  try {
    await api.postJson(ApiTarget.V1, `deals/${dealId}/templates`, {
      name,
      json_content: jsonContent,
      html_content: htmlContent,
      template_type: templateType,
    });
    return true;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return false;
  }
};
