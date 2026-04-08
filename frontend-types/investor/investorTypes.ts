import type {CamelToSnakeCaseKeys} from 'Utility/commons/transformKeys';

export type Attachment = {
  id: number;
  url: string;
  fileName: string;
  originalFileName: string;
  fileSize: number;
  formattedFileSize: string;
  createdAt: string;
  status: string;
};

export type AttachmentResponse = CamelToSnakeCaseKeys<Attachment>;

export type InvestorData = {
  id: number;
  subscriptionId: number;
  attachments: Attachment[];
  investmentValue: number;
  numberOfSecurities: number;
  investorProfileId: number;
  subscriptionAgreement: {
    id: number;
    url: string;
  };
};

export type InvestorResponse = CamelToSnakeCaseKeys<InvestorData>;
