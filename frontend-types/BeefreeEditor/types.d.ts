declare module '@beefree.io/sdk/types' {
  import type {
    BeeContentDialogs,
    BeePluginContentDialogHandler,
    IAddOnResponseImage,
    IAddOnResponseMixed,
    IAddOnResponseRowAddOn,
  } from '@beefree.io/sdk/dist/types/bee';

  export * from '@beefree.io/sdk/dist/types/bee';

  export type IAddOnResponseHTMLFixed = {
    type: 'html';
    value: {
      html: string;
      customFields?: Record<string, string>;
    };
  };
  export type IAddOnResponseButtonFixed = {
    type: 'button';
    value: Partial<{
      href: string;
      label: string;
      'background-color': string;
      'border-bottom': string;
      'border-left': string;
      'border-radius': string;
      'border-right': string;
      'border-top': string;
      color: string;
      'font-family': string;
      'font-weight': string;
      'line-height': string;
      'max-width': string;
      'padding-bottom': string;
      'padding-left': string;
      'padding-right': string;
      'padding-top': string;
      width: string;
    }>;
  };

  export type BeePluginContentDialogArgs<T> = {
    contentDialogId: string;
  } & T;

  export type IAddOnContentDialogFixed = {
    label: string;
    handler: BeePluginContentDialogHandler<
      | IAddOnResponseImage
      | IAddOnResponseMixed
      | IAddOnResponseRowAddOn
      | IAddOnResponseHTMLFixed
      | IAddOnResponseButtonFixed,
      undefined,
      | BeePluginContentDialogArgs<IAddOnResponseImage>
      | BeePluginContentDialogArgs<IAddOnResponseMixed>
      | BeePluginContentDialogArgs<IAddOnResponseRowAddOn>
      | BeePluginContentDialogArgs<IAddOnResponseHTMLFixed>
      | BeePluginContentDialogArgs<IAddOnResponseButtonFixed>
    >;
  };
  export type BeeContentDialogsFixed = Omit<BeeContentDialogs, 'addOn'> & {
    addOn?: IAddOnContentDialogFixed;
  };
}

declare module '*?raw' {
  const content: string;
  export default content;
}
