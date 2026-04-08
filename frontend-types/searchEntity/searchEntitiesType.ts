import type {SearchEntityStatus} from 'Store/deals/investors/BackgroundChecksStore';
import type {
  Attachment,
  AttachmentResponse,
} from 'Types/investor/investorTypes';
import type {SearchEntityTypeCodes} from 'Utility/commons/searchEntityUtility';

export type SearchEntities = {
  entities: SearchEntity[];
  status: SearchEntityStatus;
};

export type SearchEntity = {
  id: number;
  name: string;
  type: SearchEntityTypeCodes;
  typeNum: number;
  nameRequired: boolean;
  addressRequired: boolean;
  dobRequired: boolean;
  tinRequired: boolean;
  requiredFieldsCount: number;
  enforcementsRequired: boolean;
  status: SearchEntityStatus;
  rerunPerformed: boolean;
  emailContent: string;
  lastReviewTime: string;
  attachments: Attachment[];
};

interface RequiredFieldsData {
  count: number;
  name: boolean;
  address: boolean;
  date_of_birth: boolean;
  tin: boolean;
  enforcements: boolean;
}

export interface SearchEntitiesData {
  id: number;
  name: string;
  type: SearchEntityTypeCodes;
  type_num: number;
  status: SearchEntityStatus;
  re_run_performed: boolean;
  email_content: string;
  required_fields: RequiredFieldsData;
  attachments: AttachmentResponse[];
  last_review_time: string;
}

export interface SearchEntitiesResponse {
  entities: SearchEntitiesData[];
  status: SearchEntityStatus;
}
