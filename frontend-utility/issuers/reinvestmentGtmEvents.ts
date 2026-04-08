type ReinvestmentEventPayload = {
  issuer_id: number;
  frozen_predicted_amount: number | string;
  days_remaining: number;
  tooltip_name?: string;
};

const dispatchGtmEvent = (event: string, detail: ReinvestmentEventPayload) => {
  document.dispatchEvent(
    new CustomEvent(`GTM-EVENT:${event}`, {
      bubbles: true,
      detail,
    })
  );
};

export const dispatchBannerRendered = (
  payload: ReinvestmentEventPayload
): void => {
  dispatchGtmEvent('reinvestment_banner_rendered', payload);
};

export const dispatchCtaClicked = (payload: ReinvestmentEventPayload): void => {
  dispatchGtmEvent('reinvestment_cta_clicked', payload);
};

export const dispatchTooltipOpened = (
  payload: ReinvestmentEventPayload
): void => {
  dispatchGtmEvent('reinvestment_tooltip_opened', payload);
};
