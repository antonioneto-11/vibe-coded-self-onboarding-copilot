import type {
  BulkUpload,
  BulkUploadDetail,
  BulkUploadRow,
  UploadResponse,
} from 'Store/engage/issuer/CompanyBulkUploadsStore';
import {currentBulkUpload} from 'Store/engage/issuer/CompanyBulkUploadsStore';
import internalApi from 'Utility/internalApi';
import {bulkUploadFilesStatus} from 'Store/engage/issuer/CompanyBulkUploadsStore';
import {sanitizeFileName} from 'Utility/commons/sanitize';
import {
  fetchPresignedUrl,
  storeFile,
} from 'Utility/commons/cloudFileUploadsUtility';
import {get} from 'svelte/store';
import type {Company} from 'Store/companiesStore';
import {currentCompany} from 'Store/companiesStore';
import {alerts} from 'Store/globalStore';
import * as yup from 'yup';
import type {ErrorRow} from 'Utility/exportTable/generator';
import {exportGenerator} from 'Utility/exportTable/generator';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {CompanyDocument} from 'Store/engageStore';
import type {Column} from 'Types/Table/table';

let company: Company;

const DETAIL_STATUS = {
  pending: 0,
  upload_error: 3,
};

export type BulkUploadResponse = {
  id: number;
  upload_name: string;
  created_at: string;
  status: string;
  files_count: number;
  success_count: number;
  errors_count: number;
  company_id: number;
};

export type DetailParams = {
  file_key: string;
  file_name: string;
  status?: number;
};

export type GroupedDetails = {
  status: string;
  readable_status: string;
  total: number;
  data: {
    items: BulkUploadDetail[];
  };
};

export type BulkUploadError = {
  title: string;
  items: string[];
  total: number;
};

type FileValidationResult = {
  invalidSize: boolean;
  invalidType: boolean;
};

export const truncateFilename = (filename: string, characters: number) => {
  const filenameArray = filename.split('.');
  const extension = filenameArray.pop();
  const name = filenameArray.pop();

  if (name.length <= characters) {
    return `${name}.${extension}`;
  }

  return `${name.slice(0, characters)}...${extension}`;
};

export enum DocumentTypes {
  OTHER = 'other',
  DRS = 'drs_statement',
  SHAREHOLDER = 'shareholder_statement',
  BOOK_ENTRY = 'book_entry_statement',
  DIVIDEND = 'dividend_statement',
}

export const DOCUMENT_TYPES = [
  {
    label: 'None',
    value: DocumentTypes.OTHER,
  },
  {
    label: 'DRS Statement',
    value: DocumentTypes.DRS,
  },
  {
    label: 'Shareholder Statement',
    value: DocumentTypes.SHAREHOLDER,
  },
  {
    label: 'Book Entry Statement',
    value: DocumentTypes.BOOK_ENTRY,
  },
  {
    label: 'Dividend Statement',
    value: DocumentTypes.DIVIDEND,
  },
];

const setFileStatus = (filename: string, status: string): void => {
  bulkUploadFilesStatus.set({
    ...get(bulkUploadFilesStatus),
    [filename]: status,
  });
};

// Method for intializing company and bulk upload store values before performing uploadFiles method
const initializeStores = (): void => {
  company = {...get(currentCompany)};
};

export const documentTypeLabel = (value: DocumentTypes) => {
  if (value === DocumentTypes.OTHER) {
    return '';
  }

  return DOCUMENT_TYPES.find(type => type.value === value)?.label;
};

const transactionStatementHeaders: Column[] = [
  {name: 'Document'},
  {name: 'Document Type'},
  {name: 'Deal'},
];

const documentHeaders: Column[] = [
  {name: 'Document'},
  {name: 'Deal'},
  {name: 'Uploaded on'},
];

export type DocumentsTableConfig = {
  defaultDealText: string;
  filteredDocuments: Array<CompanyDocument>;
  headers: Column[];
  mainTitle: string;
};

export const getHeadersAndDocuments = (
  isStatements: boolean,
  documents: Array<CompanyDocument>
): DocumentsTableConfig => {
  const headers = isStatements ? transactionStatementHeaders : documentHeaders;

  const filteredDocuments = isStatements
    ? documents.filter(
        document => document.documentType !== DocumentTypes.OTHER
      )
    : documents.filter(
        document => document.documentType === DocumentTypes.OTHER
      );

  const mainTitle = isStatements ? 'Transaction Statements' : 'Documents';

  const defaultDealText = isStatements
    ? 'Purchased with external provider'
    : '';

  return {defaultDealText, filteredDocuments, headers, mainTitle};
};

export const checkFileUniqueness = (
  newFiles: File[],
  existingFiles: BulkUploadRow[],
  showError: (error: string) => void
): boolean => {
  let unique = true;
  newFiles.forEach(file => {
    const cleanedFileName = file.name.replace(
      new RegExp(/[&$+,/:;=?@<>[\]{}|\\^~%# ]/, 'g'),
      '_'
    );
    if (existingFiles.find(document => document.filename === cleanedFileName)) {
      unique = false;
      showError(`File ${cleanedFileName} is already uploaded`);
    }
  });

  return unique;
};

export const uploadFiles = async (fileList: FileList): Promise<void> => {
  initializeStores();
  const files = Array.from(fileList);
  await Promise.allSettled(
    files.map(async file => {
      const fileName = sanitizeFileName(file.name);
      try {
        await uploadFile(file, fileName);
      } catch (error) {
        console.error(
          'Unexpected error during file upload (not caught by uploadFile)',
          {fileName, error}
        );
        setFileStatus(fileName, 'upload_error');
        alerts.add('danger', `Failed to upload ${fileName}`);
      }
    })
  );
};

const uploadFile = async (
  file: File,
  filename: string
): Promise<UploadResponse> => {
  let detailParams: DetailParams;
  const bulkUploadId = get(currentBulkUpload)?.id;

  if (!bulkUploadId) {
    console.error('Cannot upload file: bulk upload ID is missing', {
      filename,
      companyId: company.id,
    });
    setFileStatus(filename, 'upload_error');
    return {fileName: filename, status: 'upload_error'};
  }

  try {
    const responseUrl = await fetchPresignedUrl(filename);

    detailParams = {
      file_key: responseUrl.file_key,
      file_name: filename,
      status: null,
    };

    await storeFile(file, responseUrl.presigned_url, file.type);

    // Creating bulk upload detail in database with pending status
    try {
      await createBulkUploadDetail(company.id, bulkUploadId, {
        ...detailParams,
        status: DETAIL_STATUS['pending'],
      });
      setFileStatus(filename, 'pending');
      return {fileName: filename, status: 'pending'};
    } catch (dbError) {
      // If database creation fails after successful upload, mark as error
      console.error(
        'Failed to create bulk upload detail after successful file upload',
        {filename, error: dbError}
      );
      setFileStatus(filename, 'upload_error');
      return {fileName: filename, status: 'upload_error'};
    }
  } catch (error) {
    // Creating bulk upload detail in database with upload_error status
    // If fetchPresignedUrl failed, we create detailParams here
    if (!detailParams) {
      detailParams = {
        file_key: '',
        file_name: filename,
        status: DETAIL_STATUS['upload_error'],
      };
    }

    try {
      await createBulkUploadDetail(company.id, bulkUploadId, {
        ...detailParams,
        status: DETAIL_STATUS['upload_error'],
      });
      setFileStatus(filename, 'upload_error');
      return {fileName: filename, status: 'upload_error'};
    } catch (dbError) {
      // Even if database creation fails, mark status locally
      console.error('Failed to create bulk upload detail for error case', {
        filename,
        error: dbError,
        originalError: error,
      });
      setFileStatus(filename, 'upload_error');
      return {fileName: filename, status: 'upload_error'};
    }
  }
};

export const createBulkUpload = async (
  companyId: number,
  uploadType: string,
  documentType: string,
  uploadName: string,
  sendNotification: boolean,
  notificationMessage: string,
  jsonNotificationMessage: object,
  confidentialEmail: boolean
): Promise<void> => {
  try {
    const url = `/companies/${companyId}/documents/bulk_uploads`;
    const params: string = JSON.stringify({
      file_identifier: uploadType,
      document_type: documentType,
      upload_name: uploadName,
      send_notification: sendNotification,
      notification_message: notificationMessage,
      json_notification_message: jsonNotificationMessage || {},
      confidential_email: confidentialEmail,
    });

    const payload = {
      body: params,
      headers: {'Content-Type': 'application/json'},
    };

    const response = await internalApi.post(url, payload);
    const bulkUpload = (await response.json()) as BulkUpload;

    if (bulkUpload?.id) currentBulkUpload.set(bulkUpload);
  } catch (error) {
    return error;
  }
};

export const getDetailsGroupedErrors = async (
  companyId: number,
  bulkUploadId: number
): Promise<GroupedDetails[]> => {
  try {
    const url = `/companies/${companyId}/documents/bulk_uploads/${bulkUploadId}/details/grouped_errors`;
    const payload = {
      headers: {'Content-Type': 'application/json'},
    };

    const response = await internalApi.get(url, payload);
    return response.json();
  } catch (_error) {
    alerts.add('danger', 'Something went wrong loading bulk upload errors.');
    return [];
  }
};

const createBulkUploadDetail = async (
  companyId: number,
  bulkUploadId: number,
  detail: DetailParams
): Promise<BulkUploadDetail> => {
  const url = `/companies/${companyId}/documents/bulk_uploads/${bulkUploadId}/details`;
  const params: string = JSON.stringify(detail);

  const payload = {
    body: params,
    headers: {'Content-Type': 'application/json'},
  };

  const response = await internalApi.post(url, payload);
  return response.json();
};

export const getBulkUploads = async (
  companyId: number
): Promise<BulkUploadResponse[]> => {
  try {
    const url = `/companies/${companyId}/documents/bulk_uploads`;
    const payload = {
      headers: {'Content-Type': 'application/json'},
    };

    const response = await internalApi.get(url, payload);
    return response.json();
  } catch (_error) {
    alerts.add('danger', 'Something went wrong loading documents.');
    return [];
  }
};

export const getBulkUpload = async (
  companyId: number,
  bulkUploadId: number
): Promise<BulkUploadResponse> => {
  try {
    const url = `/companies/${companyId}/documents/bulk_uploads/${bulkUploadId}`;
    const payload = {
      headers: {'Content-Type': 'application/json'},
    };

    const response = await internalApi.get(url, payload);
    return response.json();
  } catch (_error) {
    alerts.add('danger', 'Something went wrong loading bulk upload.');
    return null;
  }
};

export const getBulkUploadErrors = async (
  companyId: number,
  bulkUploadId: number
): Promise<BulkUploadDetail[]> => {
  try {
    const url = `/companies/${companyId}/documents/bulk_uploads/${bulkUploadId}/details/errors`;
    const payload = {
      headers: {'Content-Type': 'application/json'},
    };

    const response = await internalApi.get(url, payload);

    const result = await response.json();

    return result.items;
  } catch (_error) {
    alerts.add(
      'danger',
      'Something went wrong loading the bulk upload details.'
    );
    return [];
  }
};

export const validateFile = (file: File): FileValidationResult => {
  const invalidSize = !validSize(file);
  const invalidType = !validType(file);

  return {invalidSize, invalidType};
};

export const validSize = (file: File): boolean => {
  return file.size < 5_000_000 ? true : false;
};

const acceptedTypes = [
  'text/csv',
  'application/pdf',
  'image/jpeg',
  'image/png',
];

export const validType = (file: File): boolean => {
  return acceptedTypes.includes(file.type);
};

export const populateFileValidationsAlert = (
  invalidSizeFiles: string[],
  invalidTypeFiles: string[]
): void => {
  if (invalidSizeFiles.length) {
    alerts.add(
      'danger',
      `The following files exceed 5MB file size: ${joinNames(invalidSizeFiles)}`
    );
  }

  if (invalidTypeFiles.length) {
    alerts.add(
      'danger',
      `The types of the following files are not supported: ${joinNames(
        invalidTypeFiles
      )}`
    );
  }
};

const joinNames = (fileNames: string[]): string => {
  return fileNames.join(', ');
};

export const validationSchema = yup.object({
  upload_name: yup.string().required('Please enter a name for the bulk upload'),
  document_type: yup
    .string()
    .oneOf(
      DOCUMENT_TYPES.map(documentType => documentType.value),
      'Please select a document type'
    )
    .required('Please select a document type'),
});

export const downloadErrorsList = async (
  bulkUploadErrors: BulkUploadDetail[],
  bulkUploadName: string
) => {
  const errorsList: ErrorRow[] = bulkUploadErrors.map(error => {
    return {
      file_name: error.file_name,
      status: error.readable_status,
    };
  });

  exportGenerator(
    errorsList,
    Object.keys(errorsList[0]),
    ['file_name', 'status'],
    bulkUploadName,
    'csv'
  );
};

export const sendUploadTestEmail = async (
  userId: number,
  sendConfidentialEmail: boolean,
  jsonNotificationMessage
) => {
  const url = `/companies/${
    get(currentCompany).id
  }/documents/test_upload_email`;

  const payload = {
    body: JSON.stringify({
      user_id: userId,
      json_email: jsonNotificationMessage,
      send_confidential_email: sendConfidentialEmail,
    }),
    headers: {'Content-Type': 'application/json'},
  };

  const response = await api.post(ApiTarget.V1, url, payload);
  const body = await response.json();

  if (response?.ok) {
    alerts.add('success', 'Email successfully sent');
  } else {
    throw new Error(body ? body.error : 'Server Error');
  }
};
