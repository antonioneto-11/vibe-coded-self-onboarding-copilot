export interface ITeamMember {
  id: number | null | string;
  firstName?: string;
  lastName?: string;
  email?: string;
  permissions: Array<string>;
}

export interface Role {
  name: string;
  description?: string | null;
  exclusive: boolean | null;
  unique_per_deal?: boolean | null;
}

export interface Deal {
  id?: number;
  enterpriseId?: number | null;
  userId?: number | null;
  title?: string | null;
  issuerName?: string | null;
  pricePerSecurity?: number | null;
  currency?: string | null;
  closingDate?: string | null;
  typeOfIssuer?: string | null;
  securityType?: string | null;
  jurisdiction?: string | null;
  createdAt?: string;
  updatedAt?: string;
  reminderNumber?: number;
  reminderType?: string;
  companyId?: number | null;
  lastReminder?: string | null;
  isTemplate?: boolean | null;
  enterprisePublic?: string | null;
  lastSeen?: string | null;
  subsInCa?: boolean;
  subsInUs?: boolean;
  subsInt?: boolean;
  isFromLegacyTemplate?: boolean;
  issuerExchange?: number;
  enableSuggestions?: boolean;
  state?: number;
  roundingMode?: number | null;
  testMode?: boolean | null;
  description?: string | null;
  exchangeActive?: boolean;
  idUploadEnabled?: boolean;
  activeBulkActionsCount?: number;
  evalExpression?: string | null;
  landingPageMessage?: string | null;
  minimumInvestmentAmountCents?: number | null;
  investorUploadTemplateFileName?: string | null;
  investorUploadTemplateContentType?: string | null;
  investorUploadTemplateFileSize?: number | null;
  investorUploadTemplateUpdatedAt?: string | null;
  kind?: number;
  prohibitedIndustry?: number;
  issuerIndustry?: number;
  holdbackPercentage?: number;
  holdbackPeriodDays?: number;
  exportSize?: number | null;
  selfOnboarding?: boolean | null;
  enable506cVerification?: boolean | null;
  quicksightUid?: string | null;
  quicksightUserArn?: string | null;
  stripeSubscriptionId?: string | null;
}

export interface User {
  id?: number;
  email?: string;
  encryptedPassword?: string;
  resetPasswordToken?: string | null;
  resetPasswordSentAt?: string | null;
  rememberCreatedAt?: string | null;
  signInCount?: number;
  currentSignInAt?: string | null;
  lastSignInAt?: string | null;
  currentSignInIp?: string | null;
  lastSignInIp?: string | null;
  confirmationToken?: string | null;
  confirmedAt?: string | null;
  confirmationSentAt?: string | null;
  unconfirmedEmail?: string | null;
  createdAt?: string;
  updatedAt?: string;
  lastSeen?: string | null;
  failedAttempts?: number;
  unlockToken?: string | null;
  lockedAt?: string | null;
  skipAllEmails?: boolean | null;
  authyId?: string | null;
  lastSignInWithAuthy?: string | null;
  authyEnabled?: boolean | null;
  guestEnabled?: boolean;
  admin?: boolean;
  accountNumber?: number | null;
  lastEmailFailureAt?: string | null;
  lastEmailFailureError?: string | null;
  lastEmailReadAt?: string | null;
}

export interface EnterpriseStaffMember {
  id: number;
  user: {
    email: string;
    profile: {
      first_name: string;
      last_name: string;
    };
  };
}
export interface Enterprise {
  id: number;
  enterpriseName: string;
  isPrimary: boolean;
  staff: EnterpriseStaffMember[];
}

export interface Command {
  name: string;
  callback: Function;
}

export interface EnterprisePermissions {
  dealPermissions: string;
  investorPermissions: string;
}

export type SavedMember = {
  id: number;
  user: {
    email: string;
    profile: {
      first_name: string;
      last_name: string;
    };
  };
  roles: Role[];
};

export type CurrentUser = {
  user: User;
  roles: string[];
  canDelete: boolean;
  canEdit: boolean;
  canAdd: boolean;
};
