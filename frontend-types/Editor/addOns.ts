import type {IAddOnResponseHTMLFixed} from '@beefree.io/sdk/types';

export type ContentResolve = (
  data: IAddOnResponseHTMLFixed,
  options?: Record<string, unknown>
) => void;

export type OpenDialog = (
  resolve: ContentResolve,
  reject: () => void,
  args: IAddOnResponseHTMLFixed
) => void;

export enum CustomAddOnId {
  EMBEDDABLE = 'dealmakerEmbeddable',
  COMMENTS = 'embeddableComments',
  FORM_C_LINK = 'dmFormCLink',
  OFFERING_CIRCULAR_LINK = 'dmOfferingCircularLink',
  FAQ = 'embeddableFaq',
  INVEST_NOW = 'investNow',
  COMPANY_LOGO = 'companyLogo',
  PROGRESS_TEXT = 'dmProgressText',
  THERMOMETER = 'dmThermometer',
  LEAD_CAPTURE = 'dmLeadCapture',
}
