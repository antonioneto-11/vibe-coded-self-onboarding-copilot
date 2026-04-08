interface Window {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  gon: any;
  fastlink: {
    open: Function;
    close: Function;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Stripe: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onloadCallback: any;
  recaptchaExpired: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdfjsLib: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdfjsViewer: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  DealMakerCheckoutContext: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  populateAnalyticsDataLayer: (eventName: string, payload?: any) => void;
  DMRStepEventHandler: (eventName: string) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dataLayer: any[];
  userpilotSettings: {
    token: string;
  };
  userpilot: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    identify: (id: string, context: any) => void;
    on: (event: string, callback: () => void) => void;
  };
  issuerAhaSettings: {
    token: string;
  };
  aha: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (action: string, options: any): void;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    q?: any[];
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Intercom: (command: string, data?: any) => void;
  intercomSettings?: object;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  htevents?: any;
}
