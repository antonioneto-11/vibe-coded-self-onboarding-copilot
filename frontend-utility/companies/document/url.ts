import {documentsStore} from 'Store/engage/issuer/CompanyDocumentsStore';
import {alerts} from 'Store/globalStore';

const openTab = (url: string) => {
  const a = document.createElement('a');
  a.target = '_new';
  a.href = url;
  a.click();
};

export const documentPreview = async (id: number): Promise<void> => {
  try {
    const response = await documentsStore.getDocument(id);

    if (!response.ok && response.status === 404) {
      throw new Error('Document not found');
    }
    const data = await response.json();
    const fileUrl = await data.url;
    openTab(fileUrl);
  } catch (error) {
    alerts.add('danger', `Error fetching document: ${error.message}`);
  }
};
