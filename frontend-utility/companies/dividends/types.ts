export type ConnectionDetails = {
  connectAccountId: string;
  treasuryStatus: string;
  businessName: string | null;
  chargesEnabled: boolean;
  detailsSubmitted: boolean;
  financialAccountId: string | null;
  fundingBank?: {
    bankName: string | null;
    last4: string | null;
    accountType: string | null;
  };
};

export type DividendSetupStatus = {
  status:
    | 'ready'
    | 'needs_fa'
    | 'needs_onboarding'
    | 'pending_verification'
    | 'needs_bank_link';
  financialAccountId: string | null;
  connection: ConnectionDetails | null;
  message: string;
};

export type {WireInstructions} from 'Utility/dividends/wireInstructions';

export type SetupIntentResult = {
  clientSecret: string;
  setupIntentId: string;
  stripeAccountId: string;
  stripePublishableKey: string;
  accountHolderName: string;
};

export type ConnectAccountResult = {
  connect_account_id: string;
};

export type AccountLinkResult = {
  url: string;
};
