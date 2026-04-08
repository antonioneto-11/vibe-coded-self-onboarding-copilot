import type {ComponentType} from 'svelte';

type Binding = {
  secret: string;
  uri: string;
};

export type MessageContent = {
  strengthLevel: string;
  color: string;
  message: string;
};

export type SetupParams = {
  name: string;
  title: string;
  description: string;
  buttonName?: string;
  modalTitle?: string;
  modalDescription: string;
  buttonClass: string;
};

export type FactorResponse = {
  sid: string;
  identity: string;
  binding: Binding;
};

export type ChannelResource = {
  enableTitle: string;
  disableTitle: string;
  icon: ComponentType;
  setupAction: ComponentType;
};

export type TwoFactorChannel = {
  id?: number;
  channel?: string;
  verified?: boolean;
  updatedAt?: string;
  description?: string;
  phoneNumber?: string;
  label?: string;
  resources?: ChannelResource;
  isPreferred?: boolean;
};

export type EnabledChannel = {
  totp: boolean;
  sms: boolean;
};

export enum Channel {
  SMS = 'sms',
  AUTHENTICATOR = 'totp',
}

export type VerificationResource = {
  smsEnabled: boolean;
  totpEnabled: boolean;
  phone?: string;
};

export type SendCodeResponse = {
  success: string;
  message: string;
};
