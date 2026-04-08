import type {EntityType} from 'Store/investorProfile/entityStore';
import type {TableFilter} from 'Utility/agGridTable/tabFilters';
import type {ColDef} from 'ag-grid-community';

export type CapTableParams = {
  page?: number;
  perPage?: number;
  sortField?: string;
  sortOrder?: string;
  filters?: TableFilter[];
  searchText?: string;
};

export type ColumnDefinitionGroups = {
  investorsColumns: ColDef[];
};

export type UpdateColumnDefs = {
  field: string;
  headerName: string;
};

export enum CapTableTabs {
  INVESTORS = 'investors',
}

export type CapTableResponse = {
  rows: InvestorRowResponse[];
  rowsCount: number;
};

export interface InvestorRowResponse {
  email: string;
  phone_number: string;
  profile_type: number;
  deals: string;
  security_type: string;
  investment_amount: number;
  number_of_securities: number;
  name: string;
  country: string;
  region: string;
  city: string;
  location: string;
}

export interface InvestorRow {
  name: string;
  email: string;
  phone: string;
  profileType: string;
  deals: string[];
  securityType: string;
  numberOfSecurities: number;
  investmentAmount: number;
  location: string;
}

export type CapTableData = {
  rows: InvestorRow[];
  rowsCount: number;
};

export interface SummaryResponse {
  investor_profiles_count: string;
  deals_count: string;
  security_type: string;
  number_of_securities: string;
  investment_amount: string;
}

export interface SummaryRow {
  name: string;
  deals: string;
  securityType: string;
  numberOfSecurities: string;
  investmentAmount: string;
}

export type ShareholderInformation = {
  id: number;
  firstName: string;
  lastName: string;
  phone?: string;
  email: string;
  status: 'Follower' | 'Investor';
  tags: string[];
  notes?: string;
  shareholderLink: string;
  investorProfiles: InvestorProfilesInformation[];
};

export type InvestorProfilesInformation = {
  id: number;
  kind: EntityType;
  name: string;
  investmentAmount: string;
  numberOfSecurities: string;
};

export type InvestorInfo = {
  id: number;
  kind: EntityType;
  name: string;
  email: string;
  location: string;
  address: string;
  phone: string;
  members: ProfileMember[];
};

export type ProfileMember = {
  name: string;
  type: string;
  address: string;
  phone: string;
};

export type FilterOptionsResponse = {
  [key: string]: string[];
};
