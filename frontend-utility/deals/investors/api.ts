import api from 'Utility/api';
import {ApiTarget} from 'Types/api';

export type InviteInvestorParams = {
  email: string;
  first_name?: string;
  last_name?: string;
  state?: 'draft' | 'invited';
};

export type InviteInvestorResponse = {
  id: number;
  email: string;
  name: string;
  state: string;
};

export type InvitationLinkResponse = {
  invitation_url: string | null;
};

/**
 * Create a new investor for a deal (invite by email)
 */
export const createInvestor = async (
  dealId: number,
  params: InviteInvestorParams
): Promise<InviteInvestorResponse> => {
  const response = await api.post(ApiTarget.V1, `deals/${dealId}/investors`, {
    body: JSON.stringify(params),
    headers: {'Content-Type': 'application/json'},
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to create investor');
  }

  return response.json();
};

/**
 * Get the invitation link for a deal
 */
export const getInvitationLink = async (
  dealId: number
): Promise<InvitationLinkResponse> => {
  const response = await api.get(
    ApiTarget.V1,
    `deals/${dealId}/invitation_link`
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to get invitation link');
  }

  return response.json();
};
