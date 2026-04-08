export const CampaignTypeMap = {
  crowdfunding_closing: 'Deal Closing',
  crowdfunding_material_change: 'Material Change',
};

export type Campaign = {
  id: number;
  campaign_type: keyof typeof CampaignTypeMap;
  email_reply_to: string | null;
  email_body: string | null;
  opt_out_window: string | null;
  opt_in_window: string | null;
  opt_in_on: string | null;
  scheduled_start: string | null;
  status_string: 'Active' | 'Closed' | 'Scheduled';
  created_at: string;
};
