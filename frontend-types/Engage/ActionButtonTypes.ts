export type BulkActionType = {
  id: string;
  name: string;
  onClick: (e: CustomEvent) => void;
  modalId?: string;
  disabled?: boolean;
};

export type ModalAction = {
  eventName: string;
  message?: string;
  description?: string;
  buttonName?: string;
  buttonColor?: string;
  show?: boolean;
  dealId?: number;
};
