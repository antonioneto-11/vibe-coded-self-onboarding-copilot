import type {Class} from 'Catalyst/class';
import type {ModalProps} from 'Catalyst/components/Modal';
import ConfirmationModal from './ConfirmationModal.svelte';

export type ConfirmationModalProps = {
  open: boolean;
  title: string;
  message: string;
  textBody?: string;
  onConfirm: () => void;
  onClose: () => void;
  confirmButtonLabel: string;
  cancelButtonLabel?: string;
  size?: ModalProps['size'];
} & Class;

export {ConfirmationModal};
