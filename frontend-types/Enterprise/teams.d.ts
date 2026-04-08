export interface EnterpriseTeamMember {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  admin_role: boolean;
  accessible_deal_ids?: number[];
}

export interface EnterpriseTeamMemberResponse {
  id: number;
  full_name: string;
  email: string;
  role: string;
  accessible_deal_ids?: number[];
}

export interface EnterpriseDealResponse {
  id: number;
  title: string;
  company_name: string;
}

export interface PaginatedTeamMemberResponse {
  data: EnterpriseTeamMemberResponse[];
  page: number;
  rowsCount: number;
}
