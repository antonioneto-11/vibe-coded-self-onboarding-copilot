import type {PlatformEmailsKinds} from 'Store/deals/settings/PlatformEmails/settingsStore';

export type JourneyStep = {
  type: string;
  title: string;
  subject?: string;
  platformEmailKind?: PlatformEmailsKinds;
  customized?: boolean;
};

export type JourneySettings = {
  key: string;
  name: string;
  enabled: boolean;
  steps: JourneyStep[];
};

export type JourneyModalConfig = {
  context: 'OFF' | 'ON';
  title: string;
  message: string;
  textBody: string;
  confirmButtonLabel: string;
  testId: string;
};

export type JourneyModalConfigMap = {
  ON: JourneyModalConfig;
  OFF: JourneyModalConfig;
};
