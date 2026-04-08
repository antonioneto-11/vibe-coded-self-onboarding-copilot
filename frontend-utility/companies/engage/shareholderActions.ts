import type {ValidationSchema} from 'Utility/validations/types';
import internalApi from 'Utility/internalApi';
import {alerts} from 'Store/globalStore';
import {currentCompany, currentUser} from 'Store/engage/issuer/CompanyStore';
import type {User, Company} from 'Store/engage/issuer/CompanyStore';
import {originURL} from 'Utility/fetchAuth';

export const ShareTransferSchema: ValidationSchema = {
  'shareholder.listed_name': 'required|label:[Listed Name]',
  'shareholder.number_of_shares': 'required|label:[Number of Shares]',
  'shareholder.request_documents': 'attached|label:[Document]',
};

export const AddressChangeSchema: ValidationSchema = {
  'shareholder.old_address': 'required|label:[old address]',
  'shareholder.new_address': 'required|label:[new address]',
};

type ShareholderRequest = {
  shareholder_id: number;
  request_type: string;
  description: string;
  company_id: number;
  request_documents?: FileList;
};

type ActionResponse = {
  message: string;
  success?: boolean;
  error?: string;
};

let user: User;
let company: Company;

currentUser.subscribe((value: User) => {
  user = value;
});

currentCompany.subscribe((value: Company) => {
  company = value;
});

const baseInformation = (): string => {
  return `
    Shareholder ID: ${user.memberInfo.memberId}
    Investors ID: [${user.memberInfo.investorsIds.toString()}]
    User ID: ${user.id}
    `;
};

const convertObjectToFormData = (data: ShareholderRequest): FormData => {
  const formData: FormData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (key === 'request_documents') {
      for (const document of data.request_documents) {
        formData.append('request_documents[]', document);
      }
    } else {
      formData.append(key, value.toString());
    }
  });

  return formData;
};

const requestParams = (
  actionType: string,
  description: string,
  requestDocuments?: FileList
): FormData => {
  let data: ShareholderRequest = {
    company_id: company.id,
    shareholder_id: user.memberInfo.memberId,
    request_type: actionType,
    description: description,
  };

  if (requestDocuments) {
    data = {...data, request_documents: requestDocuments};
  }

  return convertObjectToFormData(data);
};

export const submitAddressChange = async (
  oldAddress: string,
  newAddress: string
): Promise<void> => {
  const description = `
    Old address: ${oldAddress}
    New address: ${newAddress}
    ${baseInformation()}`;

  try {
    const response = await submitShareholderActions(
      requestParams('address_change', description)
    );

    response.success
      ? alerts.add('success', response.message)
      : alerts.add('danger', response.error);
  } catch (error) {
    alerts.add('danger', error);
  }
};

export const submitShareTransfer = async (
  listedName: string,
  numberOfShares: string,
  request_documents: FileList
): Promise<void> => {
  const shareholderLink = `${originURL}/companies/${company.id}/shareholders/${user.memberInfo.memberId}`;

  const description = `
    Listed Name: ${listedName}
    Number of Shares: ${numberOfShares}
    Shareholder profile link: ${shareholderLink}
    ${baseInformation()}`;

  try {
    const response = await submitShareholderActions(
      requestParams('transfer_shares', description, request_documents)
    );

    response.success
      ? alerts.add('success', response.message)
      : alerts.add('danger', response.error);
  } catch (error) {
    alerts.add('danger', error);
  }
};

const submitShareholderActions = async (params): Promise<ActionResponse> => {
  const companyId: number = company.id;
  const shareholderId: number = user.memberInfo.memberId;

  const url = `/companies/${companyId}/shareholders/${shareholderId}/actions`;
  const payload = {
    body: params,
    headers: {},
  };

  const response = await internalApi.post(url, payload);
  return response.json();
};
