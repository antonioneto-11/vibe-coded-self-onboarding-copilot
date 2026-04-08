import {get, writable} from 'svelte/store';
import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {stepStore} from 'Store/engage/issuer/CompanyCommunicationsStore';
import {alerts} from 'Store/globalStore';
import {currentUser} from 'Store/engage/issuer/CompanyStore';

export type EmailTemplate = {
  id?: number;
  companyId?: number;
  jsonContent?: string;
  name?: string;
  thumbnailImage?: string;
};

export type EmailTemplateList = {
  data: EmailTemplate[];
  count: number;
};

const createEmailTemplatesStore = () => {
  const emailTemplatesStore = writable<EmailTemplateList>({
    data: [],
    count: 0,
  });

  const {subscribe, update, set} = emailTemplatesStore;

  const deleteTemplate = (templateId: number) => {
    update(store => {
      return {
        ...store,
        data: store.data.filter(template => template.id !== templateId),
      };
    });
  };

  return {
    set,
    subscribe,
    deleteTemplate,
  };
};

export const emailTemplatesStore = createEmailTemplatesStore();

export const selectedTemplate = writable<EmailTemplate>({
  id: 0,
  companyId: null,
  jsonContent: null,
  name: null,
  thumbnailImage: null,
});

export const getHtmlContent = async (communicationId: string | number) => {
  const url = '/custom_emails/generate_html';
  const jsonField =
    get(stepStore) === 'compose_email' ? 'json_email' : 'json_post';
  const payload = {
    body: JSON.stringify({
      communication_id: communicationId,
      json_field: jsonField,
    }),
    headers: {'Content-Type': 'application/json'},
  };

  const options = get(currentUser).id ? null : {anonymous: true};
  const response = await api.post(ApiTarget.V1, url, payload, options);
  const body = await response.json();

  if (response?.ok) {
    return body.result;
  } else {
    throw new Error(body ? body.error : 'Server Error');
  }
};

export const createTemplate = async (
  companyId: number,
  name: string,
  jsonContent: string,
  htmlContent: string
) => {
  const url = `/companies/${companyId}/news_releases/email_templates`;

  const payload = {
    body: JSON.stringify({
      name: name,
      json_content: jsonContent,
      html_content: htmlContent,
    }),
    headers: {'Content-Type': 'application/json'},
  };

  const response = await api.post(ApiTarget.V1, url, payload);
  const body = await response.json();

  if (response?.ok) {
    alerts.add('success', 'Email template was saved successfully');
  } else {
    throw new Error(body ? body.error : 'Server Error');
  }
};

export const getEmailTemplates = async (
  companyId: number,
  publicTemplate: boolean,
  page = 0,
  perPage = 8
) => {
  const params = `?page=${page}&per_page=${perPage}&public_template=${publicTemplate}`;
  const url = `/companies/${companyId}/news_releases/email_templates${params}`;

  const response = await api.get(ApiTarget.V1, url);
  const body = await response.json();

  if (response?.ok) {
    emailTemplatesStore.set(body);
  } else {
    throw new Error(body ? body.error : 'Server Error');
  }
};

export const getEmailTemplate = async (
  companyId: number,
  templateId: number
) => {
  const url = `/companies/${companyId}/news_releases/email_templates/${templateId}`;

  const response = await api.get(ApiTarget.V1, url);
  const body = await response.json();

  if (response?.ok) {
    selectedTemplate.set(body);
  } else {
    throw new Error(body ? body.error : 'Server Error');
  }
};

export const deleteEmailTemplate = async (
  companyId: number,
  templateId: number
) => {
  const url = `/companies/${companyId}/news_releases/email_templates/${templateId}`;

  return await api.delete(ApiTarget.V1, url);
};
